import "./App.css";
import FileExplorer from "./components/FileExplorer";

const data = [
  {
    id: "1",
    title: "src",
    isFolder: true,
    child: [
      {
        id: "2",
        title: "App.tsx",
        isFolder: false,
        child: [],
      },
      {
        id: "3",
        title: "components",
        isFolder: true,
        child: [],
      },
    ],
  },
  {
    id: "4",
    title: "assets",
    isFolder: true,
    child: [
      {
        id: "5",
        title: "Main.tsx",
        isFolder: true,
        child: [
          {
            id: "6",
            title: "Main.tsx",
            isFolder: false,
            child: [],
          },
        ],
      },
    ],
  },
];

function App() {
  return (
    <>
      <h3>File Explorer - Machine Coding Question</h3>
      <FileExplorer data={data} />
    </>
  );
}

export default App;
