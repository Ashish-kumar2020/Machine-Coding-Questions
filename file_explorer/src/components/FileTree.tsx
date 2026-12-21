import { useState } from "react";

type FileNode = {
  id: string;
  title: string;
  isFolder: boolean;
  child: FileNode[];
};

type FILE_TREE_PROP = {
  curr: FileNode;
   onFileClick: (id: string, title: string) => void;
  onFolderClick: (id: string, title: string) => void;
};

const FileTree = ({ curr,onFileClick,onFolderClick }: FILE_TREE_PROP) => {
  const [currFolderValue, setCurrFolderValue] = useState<string>("");
  const [currFileValue, setCurrFileValue] = useState<string>("");

  const [enableFolderInput, setEnableFolderInput] = useState<boolean>(false);
  const [enableFileInput, setEnableFileInput] = useState<boolean>(false);

const handleFolderSubmit = () => {
  if (!currFolderValue.trim()) return;

  onFolderClick(curr.id, currFolderValue);

  setCurrFolderValue("");
  setEnableFolderInput(false);
};

const handleFileSubmit = () => {
  if (!currFileValue.trim()) return;

  onFileClick(curr.id, currFileValue);

  setCurrFileValue("");
  setEnableFileInput(false);
};

  return (
    <div className="file-item">
      <div className="file-row">
        {curr.isFolder ? (
          <>
            <span className="folder-icon">📁</span>
            <span>{curr.title}</span>
            {!enableFolderInput ? (
              <button type="button" onClick={() => setEnableFolderInput(true)}>
                Add Folder
              </button>
            ) : (
              <>
                <button type="button" onClick={handleFolderSubmit}>
                  {" "}
                  Submit Folder
                </button>
                <input
                  type="text"
                  value={currFolderValue}
                  onChange={(e) => setCurrFolderValue(e.target.value)}
                />
              </>
            )}

            {!enableFileInput ? (
              <button type="button" onClick={() => setEnableFileInput(true)}>
                Add File
              </button>
            ) : (
              <>
                <button type="button" onClick={handleFileSubmit}>
                  {" "}
                  Submit File
                </button>
                <input
                  type="text"
                  value={currFileValue}
                  onChange={(e) => setCurrFileValue(e.target.value)}
                />
              </>
            )}
          </>
        ) : (
          <>
            <span>📄</span>
            <span>{curr.title}</span>
          </>
        )}
      </div>

      {curr.isFolder && (
        <div className="file-children">
          {curr.child.map((child) => (
            <FileTree key={child.id} curr={child} onFileClick={onFileClick} onFolderClick={onFolderClick}/>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileTree;
