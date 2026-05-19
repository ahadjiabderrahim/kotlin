import bg from "@assets/ChatGPT_Image_19_mai_2026,_01_33_32_1779147520814.png";

export default function ARExperience() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-bg"
      style={{ animation: "slideEnter 0.7s ease-out both" }}
    >
      <img
        src={bg}
        crossOrigin="anonymous"
        alt="Experience AR"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}
