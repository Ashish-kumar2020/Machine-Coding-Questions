import { useState } from "react";
import FileTree from "./FileTree";

type FileNode = {
  id: string;
  title: string;
  isFolder: boolean;
  child: FileNode[];
};

type DATA_PROP = {
  data: FileNode[];
};

const FileExplorer = ({ data }: DATA_PROP) => {
  const [currData, setCurrData] = useState<FileNode[]>(data);
  const [currValue, setCurrValue] = useState<string>("");

  const updateTree = (
    tree: FileNode[],
    id: string,
    details: FileNode,
  ): FileNode[] => {
    return tree.map((curr) => {
      if (curr.id === id) {
        return {
          ...curr,
          child: [...curr.child, details],
        };
      }

      return {
        ...curr,
        child: updateTree(curr.child, id, details),
      };
    });
  };

  const handleAddFolder = (id: string, title: string) => {
    // console.log(id, title);
    if (!title.trim()) return;
    const details = {
      id: crypto.randomUUID(),
      title: title.trim(),
      isFolder: true,
      child: [],
    };

    if (id !== "") {
      setCurrData((prev) => updateTree(prev, id, details));
    } else {
      setCurrData((prev) => [...prev, details]);
    }

    setCurrValue("");
  };
  const handleAddFile = (id: string, title: string) => {
    // console.log(id, title);
    if (!title.trim()) return;
    const details = {
      id: crypto.randomUUID(),
      title: title.trim(),
      isFolder: false,
      child: [],
    };

    if (id !== "") {
      setCurrData((prev) => updateTree(prev, id, details));
    } else {
      setCurrData((prev) => [...prev, details]);
    }

    setCurrValue("");
  };

  console.log(currData);
  return (
    <div className="file-explorer">
      <div>
        <input
          type="text"
          value={currValue}
          onChange={(e) => setCurrValue(e.target.value)}
        />
        <button type="button" onClick={() => handleAddFolder("", currValue)}>
          Add Folder
        </button>
        <button type="button" onClick={() => handleAddFile("", currValue)}>
          Add File
        </button>
      </div>

      {currData.map((curr) => (
        <FileTree
          key={curr.id}
          curr={curr}
          onFileClick={handleAddFile}
          onFolderClick={handleAddFolder}
        />
      ))}
    </div>
  );
};

export default FileExplorer;
