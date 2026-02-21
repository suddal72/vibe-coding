"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type Project = {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link: string;
  repo: string;
  image: string;
};

type Props = {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProjectDetailDialog({ project, open, onOpenChange }: Props) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <div className="relative mb-4 h-40 w-full overflow-hidden rounded-lg bg-muted sm:h-48">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="512px"
            />
          </div>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>{project.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>

          <div className="space-y-3 rounded-lg border border-border bg-muted/50 p-4">
            <p className="text-sm font-medium text-foreground">링크</p>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-24 shrink-0 text-muted-foreground">
                  GitHub
                </span>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-primary underline-offset-4 hover:underline"
                >
                  {project.repo === "#" ? "연결할 저장소 주소" : project.repo}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-24 shrink-0 text-muted-foreground">
                  포트폴리오 주소
                </span>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-primary underline-offset-4 hover:underline"
                >
                  {project.link === "#" ? "연결할 배포 주소" : project.link}
                </a>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            닫기
          </Button>
          <Button asChild>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              사이트 보기
            </a>
          </Button>
          <Button variant="secondary" asChild>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub 이동
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
