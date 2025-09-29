import { useState, type ChangeEvent } from "react";
import axios from "axios";

export default function UploadWithThumbnail() {
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [thumbnailUrl, setThumbnailUrl] = useState<string>("");

  const handleSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadToCloudinary(file);
  };

  const uploadToCloudinary = async (file: File) =>
  {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", import.meta.env.VITE_UPLOAD_PRESET);

    try {
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
        formData
      );

      const url = response.data.secure_url;
      setOriginalUrl(url);

      const thumb = url.replace("/upload/", "/upload/w_200,h_200,c_fill/");
      setThumbnailUrl(thumb);

    } catch (error) {
      console.error(error);
      alert("Upload thất bại!");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Upload ảnh & tạo thumbnail tự động</h3>
      <input type="file" accept="image/*" onChange={handleSelect} />

      {thumbnailUrl && (
        <div style={{ marginTop: 20 }}>
          <p>Ảnh thumbnail:</p>
          <img
            src={thumbnailUrl}
            alt="thumbnail"
            style={{ width: 200, height: 200, objectFit: "cover", cursor: "pointer" }}
            onClick={() => window.open(originalUrl, "_blank")}
          />
        </div>
      )}
    </div>
  );
}
