import { useRef, useState, type ChangeEvent } from "react";
import Cropper, { type ReactCropperElement } from "react-cropper";
import "cropperjs/dist/cropper.css";
import axios from "axios";

export default function UploadCropSimple() {
    const [image, setImage] = useState<string>("");
    const [croppedImg, setCroppedImg] = useState<string>("");
    const [uploadedUrl, setUploadedUrl] = useState<string>("");
    const cropperRef = useRef<ReactCropperElement>(null);

    const onSelect = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setImage(URL.createObjectURL(file));
    };

  const onCrop = () => {
      const cropper = cropperRef.current?.cropper;
      if (cropper && cropper.getCroppedCanvas) {
          setCroppedImg(cropper.getCroppedCanvas().toDataURL());
      }
  };

  const onUpload = async () => {
    if (!croppedImg) return alert("Cắt ảnh trước đã!");

    const blob = await fetch(croppedImg).then((res) => res.blob());
    const formData = new FormData();
    formData.append("file", blob);
    formData.append("upload_preset", import.meta.env.VITE_UPLOAD_PRESET);

    const res = await axios.post(
      `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
      formData
    );
    setUploadedUrl(res.data.secure_url);
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Crop & Upload đơn giản</h3>
  
      <input type="file" accept="image/*" onChange={onSelect} />

 
      {image && (
        <>
          <Cropper
            src={image}
            guides={false}
            aspectRatio={1}
            style={{ height: 300, width: "100%", marginTop: 10 }}
            ref={cropperRef}
          />
          <button onClick={onCrop}>Cắt ảnh</button>
        </>
      )}

      {croppedImg && (
        <>
          <img src={croppedImg} alt="cropped" style={{ width: 150, marginTop: 10 }} />
          <br />
          <button onClick={onUpload}>Upload</button>
        </>
      )}

      {uploadedUrl && (
        <div style={{ marginTop: 15 }}>
          <h4>Ảnh sau khi upload:</h4>
          <img src={uploadedUrl} alt="uploaded" style={{ width: 150 }} />
        </div>
      )}
    </div>
  );
}
