import bg from "@assets/ChatGPT_Image_May_19,_2026,_01_24_33_AM_1779147485763.png";

export default function Problem() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-bg"
      style={{ animation: "slideEnter 0.7s ease-out both" }}
    >
      <img
        src={bg}
        crossOrigin="anonymous"
        alt="Problem"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}
