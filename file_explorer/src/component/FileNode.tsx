import { useState } from "react";
import type { FILE_STRUCTURE } from "../FileNode.types";
import FileExplorer from "./FileExplorer";
import File from "./File";
import Folder from "./Folder";
import Plus from "./Plus";
import Page from "./Page";

type FileNodeProps = {
  item: FILE_STRUCTURE;
  setExplorerData: React.Dispatch<React.SetStateAction<FILE_STRUCTURE[]>>;
  parentId: number | null;
};

const FileNode = ({ item, setExplorerData, parentId }: FileNodeProps) => {
  const [toggleFolder, setToggleFolder] = useState(false);
  const [folderInput, setFolderInput] = useState("");
  const [fileInput, setFileInput] = useState("");
  const [toggleFolderInput, setToggleFolderInput] = useState(false);
  const [toggleFileInput, setToggleFileInput] = useState(false);

  const handleToggle = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    setToggleFolder((prev) => !prev);
  };

  const handleCreateFolder = (e: React.MouseEvent<SVGElement>) => {
    e.stopPropagation();

    console.log("Clicked folder ID:", item.id);
    console.log("Clicked folder name:", item.name);

    if (toggleFileInput) setToggleFileInput(false);
    setToggleFolderInput(true);
  };

  const handleCreateFile = (e: React.MouseEvent<SVGElement>) => {
    e.stopPropagation();
    console.log("Clicked", e, item.id);
    if (toggleFolderInput) setToggleFolderInput((prev) => !prev);
    setToggleFileInput((prev) => !prev);
  };

  const submitFolder = (e: React.KeyboardEvent<HTMLInputElement>) => {
    console.log("Parent Id : ", item.id);
    
    setExplorerData((prev) => {
      console.log("Previous state:", prev.filter((node) => node.id === item.id));


      return [
        ...prev,
        {
          id: Date.now(),
          name: folderInput,
          type: "folder",
        },
      ];
    });
    setToggleFolderInput(false);
    setToggleFileInput(false);
  };

  return (
    <li>
      <span
        style={{
          display: "flex",
          gap: "6px",
          alignItems: "center",
          cursor: "pointer",
        }}
        onClick={item.type === "folder" ? handleToggle : undefined}
      >
        {item.type === "folder" ? <Folder /> : <File />}
        {item.name}
        {item.type === "folder" && (
          <>
            <span onClick={handleCreateFolder}>
              <Plus />
            </span>

            <span onClick={handleCreateFile}>
              <Page />
            </span>
          </>
        )}
      </span>

      {toggleFileInput && (
        <input
          type="text"
          placeholder="Enter File Name"
          value={fileInput}
          onChange={(e) => setFileInput(e.target.value)}
        />
      )}
      {toggleFolderInput && (
        <input
          type="text"
          placeholder="Enter Folder Name"
          value={folderInput}
          onChange={(e) => setFolderInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              submitFolder(e);
            }
          }}
        />
      )}

      {toggleFolder && item.type === "folder" && (
        <FileExplorer
          explorerData={item.children || []}
          setExplorerData={setExplorerData}
          parentId={item.id}
        />
      )}
    </li>
  );
};

export default FileNode;
