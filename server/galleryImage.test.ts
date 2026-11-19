import { describe, expect, it } from "vitest";
import { sanitizeSchoolImage } from "./galleryImage";

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const pngChunk = (kind: string, data = Buffer.alloc(0)) => {
  const result = Buffer.alloc(data.length + 12);
  result.writeUInt32BE(data.length, 0);
  result.write(kind, 4, "ascii");
  data.copy(result, 8);
  return result;
};
const tinyPng = (width = 1, height = 1, withText = false) => {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  return Buffer.concat([
    pngSignature,
    pngChunk("IHDR", header),
    ...(withText ? [pngChunk("tEXt", Buffer.from("GPS location"))] : []),
    pngChunk("IDAT", Buffer.from([1, 2, 3])),
    pngChunk("IEND"),
  ]);
};

const tinyJpegWithExif = (width = 1, height = 1) => {
  const frame = Buffer.alloc(19);
  frame.set([0xff, 0xc0], 0);
  frame.writeUInt16BE(17, 2);
  frame[4] = 8;
  frame.writeUInt16BE(height, 5);
  frame.writeUInt16BE(width, 7);
  frame.set([3, 1, 0x11, 0, 2, 0x11, 0, 3, 0x11, 0], 9);
  return Buffer.concat([
    Buffer.from([0xff, 0xd8]),
    Buffer.from([0xff, 0xe1, 0x00, 0x0a, 0x45, 0x78, 0x69, 0x66, 0x00, 0x00, 0x01, 0x02]),
    frame,
    Buffer.from([0xff, 0xda, 0x00, 0x0c, 0x03, 0x01, 0x00, 0x02, 0x11, 0x03, 0x11, 0x00, 0x3f, 0x00, 0x11, 0x22, 0xff, 0xd9]),
  ]);
};

const tinyWebpWithExif = (width = 1, height = 1) => {
  const vp8Data = Buffer.alloc(10);
  vp8Data.set([0, 0, 0, 0x9d, 0x01, 0x2a], 0);
  vp8Data.writeUInt16LE(width & 0x3fff, 6);
  vp8Data.writeUInt16LE(height & 0x3fff, 8);
  const vp8 = Buffer.alloc(8 + vp8Data.length);
  vp8.write("VP8 ", 0, "ascii");
  vp8.writeUInt32LE(vp8Data.length, 4);
  vp8Data.copy(vp8, 8);
  const exifData = Buffer.from("secret gps");
  const exif = Buffer.alloc(8 + exifData.length + (exifData.length % 2));
  exif.write("EXIF", 0, "ascii");
  exif.writeUInt32LE(exifData.length, 4);
  exifData.copy(exif, 8);
  const body = Buffer.concat([Buffer.from("WEBP"), vp8, exif]);
  const header = Buffer.alloc(8);
  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(body.length, 4);
  return Buffer.concat([header, body]);
};

describe("school gallery image validation", () => {
  it("removes PNG text metadata while preserving bounded image chunks", () => {
    const result = sanitizeSchoolImage(tinyPng(1, 1, true), "image/png");
    expect(result.mimeType).toBe("image/png");
    expect(result.extension).toBe("png");
    expect(result.bytes.toString("ascii")).not.toContain("GPS location");
    expect(result.bytes.toString("ascii")).toContain("IDAT");
  });

  it("removes JPEG application metadata and accepts a bounded frame", () => {
    const result = sanitizeSchoolImage(tinyJpegWithExif(), "image/jpeg");
    expect(result.bytes.toString("ascii")).not.toContain("Exif");
    expect(result.bytes.subarray(-2).equals(Buffer.from([0xff, 0xd9]))).toBe(true);
  });

  it("removes WebP EXIF metadata and recalculates the RIFF size", () => {
    const result = sanitizeSchoolImage(tinyWebpWithExif(), "image/webp");
    expect(result.bytes.toString("ascii")).not.toContain("secret gps");
    expect(result.bytes.readUInt32LE(4)).toBe(result.bytes.length - 8);
  });

  it("rejects images whose declared pixel dimensions exceed the safety budget", () => {
    expect(() => sanitizeSchoolImage(tinyPng(6000, 6000), "image/png")).toThrow(/dimension/i);
    expect(() => sanitizeSchoolImage(tinyJpegWithExif(6000, 6000), "image/jpeg")).toThrow(/dimension/i);
    expect(() => sanitizeSchoolImage(tinyWebpWithExif(6000, 6000), "image/webp")).toThrow(/dimension/i);
  });

  it("rejects MIME mismatch, malformed files, and over-limit payloads", () => {
    expect(() => sanitizeSchoolImage(tinyPng(), "image/jpeg")).toThrow();
    expect(() => sanitizeSchoolImage(Buffer.from("not an image"), "image/png")).toThrow();
    expect(() => sanitizeSchoolImage(Buffer.alloc(3 * 1024 * 1024 + 1), "image/png")).toThrow();
  });
});
