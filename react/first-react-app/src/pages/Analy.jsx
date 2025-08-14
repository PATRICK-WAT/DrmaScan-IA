import { Camera, Image, SendHorizonal } from "lucide-react";
import { useState, useRef } from "react";

export default function Analyse() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Envoyer un message texte
  const handleSend = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setMessages((prev) => [...prev, { type: "text", content: input }]);
    setInput("");
  };

  // Gérer l'envoi d'une image
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const imageData = reader.result;
      setMessages((prev) => [...prev, { type: "image", content: imageData }]);
    };
    reader.readAsDataURL(file);
  };

  // Ouvrir la caméra
  const openCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      videoRef.current.play();
    } catch (err) {
      alert("Accès à la caméra refusé !");
      setIsCameraOpen(false);
    }
  };

  // Prendre une photo avec la caméra
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL("image/png");
    setMessages((prev) => [...prev, { type: "image", content: imageData }]);
    // Arrêter la caméra après capture
    const stream = video.srcObject;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setIsCameraOpen(false);
  };

  // Fermer la caméra sans prendre de photo
  const closeCamera = () => {
    const video = videoRef.current;
    const stream = video?.srcObject;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setIsCameraOpen(false);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100">
      <nav className="bg-blue-800 text-white text-2xl py-4 sticky top-0 z-10 shadow">
        <p className="text-center font-bold">Chatez avec DermaScan IA</p>
      </nav>
      <div className="flex-1 flex flex-col p-4 overflow-y-auto">
        <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto mb-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-400">Aucun message pour le moment.</div>
          )}
          {messages.map((msg, idx) =>
            msg.type === "text" ? (
              <div key={idx} className="self-end bg-blue-100 text-blue-900 px-4 py-2 rounded-2xl max-w-xs shadow">
                {msg.content}
              </div>
            ) : (
              <div key={idx} className="self-end">
                <img
                  src={msg.content}
                  alt="envoyé"
                  className="max-w-[200px] max-h-[200px] rounded-lg border shadow"
                />
              </div>
            )
          )}
        </div>
        {isCameraOpen && (
          <div className="flex flex-col items-center mb-4">
            <video ref={videoRef} autoPlay className="rounded-lg border mb-2 w-64 h-48 bg-black" />
            <canvas ref={canvasRef} style={{ display: "none" }} />
            <div className="flex gap-2">
              <button
                onClick={capturePhoto}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Prendre une photo
              </button>
              <button
                onClick={closeCamera}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Annuler
              </button>
            </div>
          </div>
        )}
        <form
          className="flex items-center gap-2 "
          onSubmit={handleSend}
          autoComplete="off"
        >
          <input
            type="text"
            placeholder="Tapez votre message"
            className="flex-1 px-4 py-2 border rounded-full focus:outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isCameraOpen}
          />
          <button
            type="submit"
            className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600"
            disabled={isCameraOpen}
          >
            <SendHorizonal size={20} />
          </button>
          <label
            htmlFor="fileInput"
            className="p-2 bg-black text-white rounded-full cursor-pointer hover:bg-gray-800"
            title="Envoyer une image"
          >
            <Image size={20} />
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleImage}
              disabled={isCameraOpen}
            />
          </label>
          <button
            type="button"
            className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700"
            onClick={openCamera}
            disabled={isCameraOpen}
            title="Ouvrir la caméra"
          >
            <Camera size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}