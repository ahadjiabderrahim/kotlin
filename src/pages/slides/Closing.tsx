import bg from "@assets/ChatGPT_Image_19_mai_2026,_01_36_36_1779147545181.png";

export default function Closing() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-bg"
      style={{ animation: "slideEnter 0.7s ease-out both" }}
    >
      <img
        src={bg}
        crossOrigin="anonymous"
        alt="Merci"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}
