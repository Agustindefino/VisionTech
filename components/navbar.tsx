import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header
      style={{
        backgroundColor: "#4B0082",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
      <Image src="/logo/Vision_tech.png"
          alt="Logo"
          width={100}
          height={90}
          />
      {/* <Image src="/logo/VisionTech.png"
          alt="Logo"
          width={110}
          height={100}
          /> */}
      </div>
      <nav>
        <Link href="/" style={{ marginRight: "1.5rem", color: "white", fontSize: "1.5rem" }}>
          Início
        </Link>
        <Link href="/customizar" style={{ marginRight: "1.5rem", color: "white", fontSize: "1.5rem" }}>
          Personalizar
        </Link>
        <Link href="/pedidos" style={{ marginRight: "1.5rem", color: "white", fontSize: "1.5rem" }}>
          Pedidos
        </Link>
        <Link href="/admin" style={{ color: "white", fontSize: "1.5rem" }}>
          Admin
        </Link>
        
      </nav>
    </header>
  );
}
