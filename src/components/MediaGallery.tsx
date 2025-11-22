import { useState } from "react";
import { Image, Play, Upload, Music, File as FileIcon } from "lucide-react";

interface MediaItem {
  id: number;
  type: "image" | "video" | "audio" | "file";
  title: string;
  url: string;
}

export default function MediaGallery() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [filter, setFilter] = useState<"all" | "image" | "video" | "audio" | "file">("all");

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newItems: MediaItem[] = [];

    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      const fileType = file.type;

      let type: MediaItem["type"] = "file";

      if (fileType.startsWith("image")) type = "image";
      else if (fileType.startsWith("video")) type = "video";
      else if (fileType.startsWith("audio")) type = "audio";
      else type = "file";

      newItems.push({
        id: Date.now() + Math.random(),
        type,
        title: file.name,
        url,
      });
    });

    setMedia((prev) => [...newItems, ...prev]);
  };

  const filtered =
    filter === "all" ? media : media.filter((m) => m.type === filter);

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="flex items-center justify-center mb-8">
          <Image className="w-8 h-8 text-blue-600 mr-3" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Media Galereyasi
          </h2>
        </div>

        {/* UPLOAD */}
        <div className="flex justify-center mb-8">
          <label className="px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl shadow-lg cursor-pointer flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Fayl yuklash
            <input
              type="file"
              multiple
              accept="image/*,video/*,audio/*,.pdf,.docx,.pptx,.zip"
              className="hidden"
              onChange={handleUpload}
            />
          </label>
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { key: "all", label: "Hammasi" },
            { key: "image", label: "Rasmlar" },
            { key: "video", label: "Videolar" },
            { key: "audio", label: "Audio" },
            { key: "file", label: "Fayllar" },
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={() => setFilter(btn.key as any)}
              className={`px-5 py-2 rounded-xl text-sm md:text-base transition-all ${
                filter === btn.key
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white/70 text-gray-700 hover:bg-white"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white/50 rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="aspect-video bg-gray-200 flex items-center justify-center relative">

                {/* ---------- IMAGE ---------- */}
                {item.type === "image" && (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}

                {/* ---------- VIDEO ---------- */}
                {item.type === "video" && (
                  <video
                    src={item.url}
                    muted
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}

                {/* ---------- AUDIO ---------- */}
                {item.type === "audio" && (
                  <div className="p-4 bg-white rounded-xl shadow-md">
                    <Music className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                    <audio controls src={item.url} className="w-full" />
                  </div>
                )}

                {/* ---------- FILE (pdf/doc/zip) ---------- */}
                {item.type === "file" && (
                  <div className="p-4 bg-white rounded-xl shadow-md text-center">
                    <FileIcon className="w-12 h-12 text-gray-700 mx-auto" />
                    <p className="text-sm mt-2 text-gray-800">{item.title}</p>
                  </div>
                )}

                {/* Overlay for images/videos */}
                {(item.type === "image" || item.type === "video") && (
                  <>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all"></div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      {item.type === "video" ? (
                        <Play className="w-14 h-14 text-white" />
                      ) : (
                        <Image className="w-14 h-14 text-white" />
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Caption */}
              <div className="p-3 bg-white text-sm font-medium text-gray-700 text-center">
                {item.title}
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM TEXT */}
        <p className="text-center text-gray-600 mt-12 italic">
          Rasmlar, videolar, audio va fayllarni yuklab galereyangizni to‘ldiring.
        </p>
      </div>
    </section>
  );
}
