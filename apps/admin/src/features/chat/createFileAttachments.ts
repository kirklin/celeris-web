import type { Attachment } from "./types";
import { createLocalId } from "~/shared/createLocalId";

/**
 * Files stay in this browser. A real app uploads them and sends the address it gets back.
 * 文件只保留在当前浏览器中；实际应用应先上传文件，再发送返回的地址。
 */
export function createFileAttachments(files: Iterable<File> | null): Attachment[] {
  return Array.from(files ?? [], file => ({ id: createLocalId(), kind: "file", name: file.name, size: file.size, url: URL.createObjectURL(file) }));
}
