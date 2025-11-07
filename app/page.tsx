import Image from "next/image";
import HeroCarousel from "../components/heroSection";

export default function HomePage() {
  return (
    <div>
      <HeroCarousel />
      <section style={{ padding: "4rem 2rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "600" }}>Destaques</h2>
        <p style={{ color: "#555", marginTop: "0.5rem" }}>
          Conheça nossos modelos mais procurados
        </p>
        <div style={{ textAlign: "center", marginTop: "2rem", display:"flex", justifyContent: "space-around"}}>
          
          <Image src="/images/Aviador.jpeg"
          alt="Óculos Aviador"
          width={400}
          height={300}
          />
          <Image src="/images/Redondo.jpeg"
          alt="Óculos Redondo"
          width={400}
          height={300}
          />
          <Image src="/images/QuadradoPreto.jpeg"
          alt="Óculos Quadrado Preto"
          width={400}
          height={300}
          />

        </div>

      </section>
    </div>
  );
}
