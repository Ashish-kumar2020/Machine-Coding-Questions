export type FILE_STRUCTURE = {
  id: number;
  name: string;
  type: "file" | "folder";
  children?: FILE_STRUCTURE[];
};

export type FILE_SYSTEM_TYPE = {
    explorerData: FILE_STRUCTURE[];
    setExplorerData: React.Dispatch<React.SetStateAction<FILE_STRUCTURE[]>>;
    parentId: number | null;
}