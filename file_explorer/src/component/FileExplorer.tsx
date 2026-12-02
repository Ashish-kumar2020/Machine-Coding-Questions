import type { FILE_SYSTEM_TYPE } from "../FileNode.types";
import FileNode from "./FileNode";

const FileExplorer = ({ explorerData, setExplorerData, parentId }: FILE_SYSTEM_TYPE) => {
  return (
    <div>
      <ul style={{ paddingLeft: "20px" }}>
        {explorerData.map((item) => (
          <FileNode
            key={item.id}
            item={item}
            setExplorerData={setExplorerData}
            parentId={parentId}
          />
        ))}
      </ul>
    </div>
  );
};

export default FileExplorer;
