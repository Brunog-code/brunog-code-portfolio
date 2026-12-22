import "./about.css";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { InteractiveCube } from "../lib/Three/InteractiveCube";
import { Button } from "../Button/Button";
import { useScrollTitle } from "../../hooks/useScrollTitle";
import { Certificates } from "../Certificates/Certificates";
import { SiTypescript, SiNodedotjs, SiReact, SiHtml5 } from "react-icons/si";

export const About = () => {
  const refPipe = useRef<HTMLDivElement | null>(null);
  const [isWebGLSupported, setIsWebGLSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Verifica suporte ao WebGL (fallback se não suportar)
  useEffect(() => {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) setIsWebGLSupported(false);
  }, []);

  //verifica se é mobile
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // animação da div (linha)
  const { scrollYProgress: scrollPipe } = useScroll({
    target: refPipe,
    offset: ["start end", "end 70%"],
  });

  const lineColor = useTransform(scrollPipe, [0, 1], ["#6a11cb", "#ff007f"]);

  // animação do título
  const { refTitle, scale, opacity } = useScrollTitle({
    scaleRange: [4, 1],
    opacityRange: [0, 1],
  });

  return (
    <section className="container-about">
      <div className="title">
        <motion.h1
          ref={refTitle}
          style={{
            scale,
            opacity,
          }}
        >
          <span className="key-title">&#123;</span>Sobre
          <span className="key-title">&#125;</span>
        </motion.h1>
      </div>

      <div className="content">
        <div className="about-text">
          <motion.div
            ref={refPipe}
            className="pipe"
            style={{
              scaleY: scrollPipe,
              width: "50px",
              borderRadius: "4px",
              backgroundColor: lineColor,
              transformOrigin: "0%",
            }}
          ></motion.div>

          <div className="wrap-about-btn-resume">
            <p>
              Apaixonado por tecnologia e pela criação de soluções que
              realmente fazem a diferença, venho me dedicando ao desenvolvimento
              web, com foco em{" "}
              <span className="about-text-Highlight-purple">
                JavaScript, TypeScript, React, Node.js, Next.js e bancos de
                dados
              </span>
              <span className="about-dot">.</span> Sou formado em{" "}
              <span className="about-text-Highlight-pink">
                Análise e Desenvolvimento de Sistemas
              </span>{" "}
              e busco continuar evoluindo como desenvolvedor Fullstack, unindo
              boas práticas, performance e design funcional
              <span className="about-dot">.</span> Também possuo experiência no
              desenvolvimento mobile com{" "}
              <span className="about-text-Highlight-purple">React Native</span>,
              criando aplicações modernas com comunicação em tempo real,
              integração com APIs e arquiteturas escaláveis. Atualmente, estou
              ampliando meus conhecimentos em{" "}
              <span className="about-text-Highlight-purple">
                C#, Docker, AWS e automação com n8n
              </span>
              <span className="about-dot">.</span>
            </p>

            <div>
              <a
                href="/Resumo.pdf"
                download
                style={{ color: "inherit", textDecoration: "none" }}
              >
                <Button py="1rem" color="#7f00ff">
                  Download Resumo
                </Button>
              </a>
            </div>
          </div>
        </div>

        <div className="about-img">
          <div className="wrap-cube-about">
            {isWebGLSupported && !isMobile ? (
              <InteractiveCube />
            ) : (
              <>
                <div className="wrap-img-fallback-about">
                  <img
                    src="/img-about.png"
                    alt="Imagem-homem-computador-fallback cubo"
                    className="fallback-cube"
                  />
                </div>

                {/* container, sem overflow */}
                <div className="icons-around-fallback">
                  <SiReact
                    color="#61DAFB"
                    size={50}
                    className="icon-about-animation icon-about-react"
                  />
                  <SiTypescript
                    color="#3178C6"
                    size={50}
                    className="icon-about-animation  icon-about-ts"
                  />
                  <SiNodedotjs
                    color="#5FA04E"
                    size={50}
                    className="icon-about-animation icon-about-node"
                  />
                  <SiHtml5
                    color="#E34F26"
                    size={50}
                    className="icon-about-animation icon-about-html"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <Certificates />
    </section>
  );
};
