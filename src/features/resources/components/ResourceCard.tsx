"use client";

import React from "react";
import { Link2, FileText, Github, FolderOpen, ExternalLink, Calendar } from "lucide-react";
import { Resource } from "@/lib/mockData";

interface ResourceCardProps {
  resource: Resource;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const getCategoryIcon = (cat: Resource["category"]) => {
    switch (cat) {
      case "Github":
        return <Github className="h-3.5 w-3.5" />;
      case "PDF":
        return <FileText className="h-3.5 w-3.5" />;
      case "Drive":
        return <FolderOpen className="h-3.5 w-3.5" />;
      default:
        return <Link2 className="h-3.5 w-3.5" />;
    }
  };

  const getCategoryColor = (cat: Resource["category"]) => {
    switch (cat) {
      case "Github":
        return "bg-zinc-800 text-zinc-50 dark:bg-zinc-900 border-zinc-700";
      case "PDF":
        return "bg-red-500/10 text-red-600 border-red-200/55 dark:border-red-900/55";
      case "Drive":
        return "bg-green-500/10 text-green-600 border-green-200/55 dark:border-green-900/55";
      case "Roadmap":
        return "bg-blue-500/10 text-blue-600 border-blue-200/55 dark:border-blue-900/55";
      default:
        return "bg-muted text-muted-foreground border-border/80";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="border border-border bg-card text-card-foreground rounded-lg p-3 shadow-xs flex flex-col gap-2 font-sans hover:border-muted-foreground/30 transition-colors">
      {/* Category Indicator */}
      <div className="flex items-center justify-between">
        <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${getCategoryColor(resource.category)}`}>
          {getCategoryIcon(resource.category)}
          <span>{resource.category}</span>
        </div>
        <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
          <Calendar className="h-2.5 w-2.5" />
          <span>{formatDate(resource.createdAt)}</span>
        </div>
      </div>

      {/* Main Details */}
      <div className="space-y-0.5">
        <h3 className="text-xs font-bold text-foreground leading-snug">{resource.title}</h3>
        {resource.description && (
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            {resource.description}
          </p>
        )}
      </div>

      {/* Direct Link Trigger */}
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between mt-1 text-[10px] text-primary hover:text-primary/90 font-bold bg-muted hover:bg-muted/80 p-2 rounded-md transition-colors"
      >
        <span className="truncate max-w-[280px]">{resource.url}</span>
        <ExternalLink className="h-3 w-3 shrink-0 ml-2" />
      </a>
    </div>
  );
}
