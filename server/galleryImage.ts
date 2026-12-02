const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const MAX_IMAGE_DIMENSION = 6000;
const MAX_IMAGE_PIXELS = 12_000_000;
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

export type SchoolImageMime = "image/jpeg" | "image/png" | "image/webp";
export type SanitizedSchoolImage = {
  bytes: Buffer;
  mimeType: SchoolImageMime;
  extension: "jpg" | "png" | "webp";
};

type ImageDimensions = { width: number; height: number };

function assertSafeDimensions({ width, height }: ImageDimensions) {
  if (
    !Number.isSafeInteger(width) ||
    !Number.isSafeInteger(height) ||
    width < 1 ||
    height < 1 ||
    width > MAX_IMAGE_DIMENSION ||
    height > MAX_IMAGE_DIMENSION ||
    width * height > MAX_IMAGE_PIXELS
  ) {
    throw new Error("Image dimensions exceed the gallery safety limit");
  }
}

function isPng(bytes: Buffer) {
  return bytes.length >= PNG_SIGNATURE.length && bytes.subarray(0, 8).equals(PNG_SIGNATURE);
}

function sanitizePng(bytes: Buffer): Buffer {
  let offset = 8;
  let dimensions: ImageDimensions | undefined;
  let sawData = false;
  let sawEnd = false;
  const chunks: Buffer[] = [PNG_SIGNATURE];
  while (offset + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(offset);
    const chunkEnd = offset + 12 + length;
    if (chunkEnd > bytes.length) throw new Error("Invalid PNG chunk length");
    const kind = bytes.toString("ascii", offset + 4, offset + 8);
    if (kind === "IHDR") {
      if (dimensions || length !== 13) throw new Error("Invalid PNG header");
      dimensions = {
        width: bytes.readUInt32BE(offset + 8),
        height: bytes.readUInt32BE(offset + 12),
      };
      assertSafeDimensions(dimensions);
    }
    if (kind === "IDAT") sawData = true;
    if (["acTL", "fcTL", "fdAT"].includes(kind)) throw new Error("Animated images are not accepted");
    if (["IHDR", "PLTE", "IDAT", "IEND"].includes(kind)) {
      chunks.push(bytes.subarray(offset, chunkEnd));
    }
    offset = chunkEnd;
    if (kind === "IEND") {
      if (length !== 0) throw new Error("Invalid PNG end chunk");
      sawEnd = true;
      break;
    }
  }
  if (!dimensions || !sawData || !sawEnd || offset !== bytes.length) {
    throw new Error("Incomplete PNG image");
  }
  return Buffer.concat(chunks);
}

const JPEG_FRAME_MARKERS = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7,
  0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
]);

function sanitizeJpeg(bytes: Buffer): Buffer {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error("Invalid JPEG header");
  }
  const chunks: Buffer[] = [bytes.subarray(0, 2)];
  let offset = 2;
  let sawFrame = false;
  let sawScan = false;
  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) throw new Error("Invalid JPEG marker");
    const markerStart = offset;
    while (offset < bytes.length && bytes[offset] === 0xff) offset += 1;
    if (offset >= bytes.length) throw new Error("Incomplete JPEG marker");
    const marker = bytes[offset++];
    if (marker === 0xd9) {
      chunks.push(bytes.subarray(markerStart, offset));
      break;
    }
    if (marker >= 0xd0 && marker <= 0xd7) {
      chunks.push(bytes.subarray(markerStart, offset));
      continue;
    }
    if (marker === 0x01) {
      chunks.push(bytes.subarray(markerStart, offset));
      continue;
    }
    if (offset + 2 > bytes.length) throw new Error("Incomplete JPEG segment");
    const segmentLength = bytes.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > bytes.length) {
      throw new Error("Invalid JPEG segment length");
    }
    const segmentEnd = offset + segmentLength;
    if (JPEG_FRAME_MARKERS.has(marker)) {
      if (sawFrame || segmentLength < 8) throw new Error("Invalid JPEG frame header");
      assertSafeDimensions({
        height: bytes.readUInt16BE(offset + 3),
        width: bytes.readUInt16BE(offset + 5),
      });
      sawFrame = true;
    }
    const isMetadata = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;
    if (!isMetadata) chunks.push(bytes.subarray(markerStart, segmentEnd));
    offset = segmentEnd;
    if (marker === 0xda) {
      chunks.push(bytes.subarray(offset));
      sawScan = true;
      break;
    }
  }
  if (!sawFrame || !sawScan) throw new Error("JPEG has no bounded image frame or scan");
  return Buffer.concat(chunks);
}

function webpDimensions(kind: string, data: Buffer): ImageDimensions {
  if (kind === "VP8 ") {
    if (
      data.length < 10 ||
      data[3] !== 0x9d ||
      data[4] !== 0x01 ||
      data[5] !== 0x2a
    ) {
      throw new Error("Invalid WebP VP8 frame header");
    }
    return {
      width: data.readUInt16LE(6) & 0x3fff,
      height: data.readUInt16LE(8) & 0x3fff,
    };
  }
  if (kind === "VP8L") {
    if (data.length < 5 || data[0] !== 0x2f) throw new Error("Invalid WebP VP8L frame header");
    return {
      width: 1 + data[1] + ((data[2] & 0x3f) << 8),
      height: 1 + (data[2] >> 6) + (data[3] << 2) + ((data[4] & 0x0f) << 10),
    };
  }
  if (kind === "VP8X") {
    if (data.length !== 10) throw new Error("Invalid WebP extended frame header");
    return {
      width: 1 + data.readUIntLE(4, 3),
      height: 1 + data.readUIntLE(7, 3),
    };
  }
  throw new Error("Unsupported WebP frame");
}

function sanitizeWebp(bytes: Buffer): Buffer {
  if (
    bytes.length < 20 ||
    bytes.toString("ascii", 0, 4) !== "RIFF" ||
    bytes.readUInt32LE(4) !== bytes.length - 8 ||
    bytes.toString("ascii", 8, 12) !== "WEBP"
  ) {
    throw new Error("Invalid WebP header");
  }
  const chunks: Buffer[] = [];
  let offset = 12;
  let hasImageData = false;
  let dimensions: ImageDimensions | undefined;
  while (offset + 8 <= bytes.length) {
    const kind = bytes.toString("ascii", offset, offset + 4);
    const length = bytes.readUInt32LE(offset + 4);
    const paddedLength = length + (length % 2);
    const chunkEnd = offset + 8 + paddedLength;
    if (chunkEnd > bytes.length) throw new Error("Invalid WebP chunk length");
    if (kind === "ANIM" || kind === "ANMF") throw new Error("Animated images are not accepted");
    const data = bytes.subarray(offset + 8, offset + 8 + length);
    if (kind === "VP8 " || kind === "VP8L" || kind === "VP8X") {
      const foundDimensions = webpDimensions(kind, data);
      assertSafeDimensions(foundDimensions);
      if (
        dimensions &&
        (dimensions.width !== foundDimensions.width || dimensions.height !== foundDimensions.height)
      ) {
        throw new Error("Inconsistent WebP frame dimensions");
      }
      dimensions = foundDimensions;
    }
    if (kind === "VP8 " || kind === "VP8L") hasImageData = true;
    if (kind === "VP8X") {
      const clean = Buffer.from(bytes.subarray(offset, chunkEnd));
      clean[8] &= ~0x2e; // Clear ICC profile, EXIF, XMP and animation flags.
      chunks.push(clean);
    } else if (!["ICCP", "EXIF", "XMP "].includes(kind)) {
      chunks.push(bytes.subarray(offset, chunkEnd));
    }
    offset = chunkEnd;
  }
  if (offset !== bytes.length || !hasImageData || !dimensions) {
    throw new Error("Incomplete WebP image");
  }
  const body = Buffer.concat([Buffer.from("WEBP", "ascii"), ...chunks]);
  const header = Buffer.alloc(8);
  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(body.length, 4);
  return Buffer.concat([header, body]);
}

export function sanitizeSchoolImage(input: Buffer, declaredMime: string): SanitizedSchoolImage {
  if (input.length === 0 || input.length > MAX_IMAGE_BYTES) {
    throw new Error("Image must be between 1 byte and 3 MiB");
  }
  let mimeType: SchoolImageMime;
  let bytes: Buffer;
  let extension: SanitizedSchoolImage["extension"];
  if (isPng(input)) {
    mimeType = "image/png";
    extension = "png";
    bytes = sanitizePng(input);
  } else if (input[0] === 0xff && input[1] === 0xd8) {
    mimeType = "image/jpeg";
    extension = "jpg";
    bytes = sanitizeJpeg(input);
  } else if (
    input.length >= 12 &&
    input.toString("ascii", 0, 4) === "RIFF" &&
    input.toString("ascii", 8, 12) === "WEBP"
  ) {
    mimeType = "image/webp";
    extension = "webp";
    bytes = sanitizeWebp(input);
  } else {
    throw new Error("Unsupported image format");
  }
  if (declaredMime !== mimeType) throw new Error("Declared image type does not match file content");
  return { bytes, mimeType, extension };
}
