"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectDetailDialog, type Project } from "./project-detail-dialog";

type Props = { projects: Project[] };

export function ProjectsSection({ projects }: Props) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const openDetail = (project: Project) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  return (
    <>
      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            role="button"
            tabIndex={0}
            className="cursor-pointer overflow-hidden transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => openDetail(project)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openDetail(project);
              }
            }}
          >
            <div className="relative h-44 w-full overflow-hidden bg-muted sm:h-52">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
              />
            </div>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge key={t} variant="secondary">
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="gap-4 pt-0">
              <Button
                variant="link"
                className="h-auto p-0"
                asChild
                onClick={(e) => e.stopPropagation()}
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  사이트 보기
                </a>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground"
                asChild
                onClick={(e) => e.stopPropagation()}
              >
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  코드 보기
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  openDetail(project);
                }}
              >
                자세히 보기
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <ProjectDetailDialog
        project={selectedProject}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}
