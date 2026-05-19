import bg from "@assets/ChatGPT_Image_19_mai_2026,_01_35_17_1779147528023.png";

export default function Profile() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-bg"
      style={{ animation: "slideEnter 0.7s ease-out both" }}
    >
      <img
        src={bg}
        crossOrigin="anonymous"
        alt="Profil et projets"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}
