import { useState, type ChangeEvent } from "react";
import axios from "axios";
export default function Upload() {
    const [fileList, setFileList] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [imgUrl, setImgUrl] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;

        if (file) {
            setFileList(file);
            setPreview(URL.createObjectURL(file));
        }
    };
    const handleUpload = async () => {
        if (!fileList) {
            alert("Vui lòng chọn file");
            return;
        }
        const formData = new FormData();
        formData.append("file", fileList);
        formData.append("upload_preset", import.meta.env.VITE_UPLOAD_PRESET);
        formData.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);

        try {
            setLoading(true);
            const response = await axios.post(
                `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
                formData
            );
            const data = response.data;
            setImgUrl(data.secure_url);
        } catch (error) {
            console.error("Error uploading image:", error);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div>
            <input type="file" onChange={handleChange} />
            <button onClick={handleUpload} disabled={loading}>
                {loading ? "Uploading..." : "Upload Image"}
            </button>
            {preview && (
                <div>
                    <h3>Image Preview:</h3>
                    <img src={preview} alt="Preview" style={{ width: "200px" }} />
                </div>
            )}
            {imgUrl && (
                <div>
                    <h3> Uploaded Image URL: </h3>
                    <img src={imgUrl} alt="Uploaded" style={{ width: "200px" }} />
                </div>
            )}
        </div>
    );
}
