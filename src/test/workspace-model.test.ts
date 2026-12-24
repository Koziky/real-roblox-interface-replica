import { describe, expect, it } from "vitest";
import { changeScriptCode, closeUnpinned, duplicateScript, initialFolders } from "@/components/workspace-model";
describe("Workspace interaction rules", () => {
  it("starts Cloud Scripts and Auto-Execute collapsed", () => { expect(initialFolders).toEqual({ cloud: false, auto: false }); });
  it("prevents edits to a read-only tab", () => { expect(changeScriptCode([{ id: "a", name: "A", code: "original", readOnly: true }], "a", "changed")[0]?.code).toBe("original"); });
  it("allows edits to a writable tab", () => { expect(changeScriptCode([{ id: "a", name: "A", code: "original" }], "a", "changed")[0]?.code).toBe("changed"); });
  it("duplicates code with a distinct id and unpinned state", () => { expect(duplicateScript({ id: "a", name: "A", code: "hello", pinned: true }, "b")).toEqual({ id: "b", name: "A (copy)", code: "hello", pinned: false }); });
  it("retains pinned tabs when closing all unpinned tabs", () => { expect(closeUnpinned([{ id: "a", name: "A", code: "", pinned: true }, { id: "b", name: "B", code: "" }]).map((tab) => tab.id)).toEqual(["a"]); });
});