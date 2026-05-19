import bg from "@assets/ChatGPT_Image_May_19,_2026,_01_29_17_AM_1779147495724.png";

export default function Auth() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-bg"
      style={{ animation: "slideEnter 0.7s ease-out both" }}
    >
      <img
        src={bg}
        crossOrigin="anonymous"
        alt="Connexion et inscription"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}
