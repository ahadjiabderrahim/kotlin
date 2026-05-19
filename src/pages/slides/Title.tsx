import bg from "@assets/ChatGPT_Image_May_19,_2026,_01_22_26_AM_1779147481542.png";

export default function Title() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-bg"
      style={{ animation: "slideEnter 0.7s ease-out both" }}
    >
      <img
        src={bg}
        crossOrigin="anonymous"
        alt="SmartHome AR title"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}
