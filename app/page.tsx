import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ProjectsSection } from "./components/projects-section";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80";
const PROJECT_IMAGES = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80",
];

export default function Home() {
  const projects = [
    {
      id: 1,
      title: "프로젝트 제목 1",
      description: "프로젝트에 대한 간단한 설명을 여기에 작성하세요.",
      tech: ["React", "TypeScript", "Tailwind"],
      link: "#",
      repo: "#",
      image: PROJECT_IMAGES[0],
    },
    {
      id: 2,
      title: "프로젝트 제목 2",
      description: "프로젝트에 대한 간단한 설명을 여기에 작성하세요.",
      tech: ["Next.js", "Node.js"],
      link: "#",
      repo: "#",
      image: PROJECT_IMAGES[1],
    },
    {
      id: 3,
      title: "프로젝트 제목 3",
      description: "프로젝트에 대한 간단한 설명을 여기에 작성하세요.",
      tech: ["Python", "FastAPI"],
      link: "#",
      repo: "#",
      image: PROJECT_IMAGES[2],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* 네비게이션 */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <nav className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
          <Link
            href="#"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            포트폴리오
          </Link>
          <ul className="flex gap-6 text-sm font-medium text-muted-foreground">
            <li>
              <Link href="#about" className="transition-colors hover:text-foreground">
                소개
              </Link>
            </li>
            <li>
              <Link href="#projects" className="transition-colors hover:text-foreground">
                프로젝트
              </Link>
            </li>
            <li>
              <Link href="#contact" className="transition-colors hover:text-foreground">
                연락처
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        {/* 히어로 섹션 */}
        <section
          id="about"
          className="mx-auto max-w-4xl px-6 py-24 sm:py-32"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
            <div className="flex-1">
              <p className="mb-3 text-sm font-medium text-muted-foreground">
                안녕하세요,
              </p>
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                개발자{" "}
                <span className="text-muted-foreground">이름</span>
                입니다.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                사용자 경험과 유지보수성을 고려한 웹 개발을 합니다. 여기에 자신의
                한 줄 소개나 관심 분야를 자유롭게 작성하세요.
              </p>
              <div className="mt-8 flex gap-4">
                <Button asChild size="lg">
                  <Link href="#projects">프로젝트 보기</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#contact">연락하기</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 w-full shrink-0 overflow-hidden rounded-2xl border border-border bg-muted sm:h-72 lg:h-80 lg:w-96">
              <Image
                src={HERO_IMAGE}
                alt="개발 작업 환경"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 384px"
                priority
              />
            </div>
          </div>
        </section>

        {/* 프로젝트 섹션 */}
        <section
          id="projects"
          className="border-t border-border bg-muted/30"
        >
          <div className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
            <p className="mb-2 text-sm font-medium text-muted-foreground">
              작업물
            </p>
            <h2 className="mb-12 text-2xl font-semibold tracking-tight sm:text-3xl">
              프로젝트
            </h2>

            <ProjectsSection projects={projects} />
          </div>
        </section>

        {/* 연락처 섹션 */}
        <section id="contact" className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
          <p className="mb-2 text-sm font-medium text-muted-foreground">
            함께 일해요
          </p>
          <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">
            연락처
          </h2>
          <p className="mb-8 max-w-xl text-muted-foreground">
            새로운 프로젝트나 협업에 관심이 있으시면 아래로 연락 주세요.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <a href="mailto:your@email.com">이메일 보내기</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </Button>
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-4xl px-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} 포트폴리오. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
