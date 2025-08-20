import { useState } from "react";
import { useRouter } from "next/router";

export default function Upload() {
  const [file, setFile] = useState(null);
  const router = useRouter();

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please choose a file!");
      return;
    }
    alert("Dummy upload success: " + file.name);
    router.push("/dashboard");
  };

  return (
    <div>
      <h2>Upload CSV</h2>
      <form onSubmit={handleUpload}>
        <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files[0])} />
        <br />
        <button type="submit">Upload</button>
      </form>
    </div>
  );
}
