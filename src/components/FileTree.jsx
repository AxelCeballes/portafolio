import { useState } from 'react'
import { ChevronDown, ChevronRight, FileText, Folder, FolderOpen, Link2 } from 'lucide-react'

/**
 * FileTree (React/JSX, Vite-compatible)
 * Inspired by the visual/interaction pattern of sv-animations File Tree.
 * Implemented natively in React (no Svelte syntax).
 */
function TreeRow({ node, depth, defaultOpen, onFileAction }) {
  const [open, setOpen] = useState(defaultOpen ?? depth < 1)
  const isFolder = node.type === 'folder'
  const paddingLeft = 12 + depth * 16

  if (isFolder) {
    return (
      <div className="min-w-0">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full min-w-0 items-center gap-2 border-b border-[#1a1a1d] py-2 pr-3 text-left text-sm text-[#D4D4D8] transition hover:bg-[#141416] hover:text-[#F4F4F2]"
          style={{ paddingLeft }}
          aria-expanded={open}
          data-cursor="LINK"
        >
          {open ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#9E9EA4]" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#9E9EA4]" aria-hidden="true" />
          )}
          {open ? (
            <FolderOpen className="h-4 w-4 shrink-0 text-[#F4F4F2]" aria-hidden="true" />
          ) : (
            <Folder className="h-4 w-4 shrink-0 text-[#9E9EA4]" aria-hidden="true" />
          )}
          <span className="truncate font-mono text-[12px] tracking-[0.01em]">{node.name}</span>
          {node.meta ? (
            <span className="ml-auto hidden shrink-0 pl-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#666] sm:inline">
              {node.meta}
            </span>
          ) : null}
        </button>
        {open && Array.isArray(node.children) ? (
          <div className="min-w-0">
            {node.children.map((child) => (
              <TreeRow
                key={`${node.name}-${child.name}`}
                node={child}
                depth={depth + 1}
                defaultOpen={defaultOpen}
                onFileAction={onFileAction}
              />
            ))}
          </div>
        ) : null}
      </div>
    )
  }

  const isLink = typeof node.href === 'string' && node.href.length > 0
  const Tag = isLink ? 'a' : 'button'
  const props = isLink
    ? {
        href: node.href,
        target: node.href.startsWith('mailto:') ? undefined : node.external ? '_blank' : undefined,
        rel: node.external ? 'noreferrer' : undefined,
        download: node.download ? (node.download === true ? node.name : node.download) : undefined,
      }
    : {
        type: 'button',
        onClick: () => onFileAction?.(node),
      }

  return (
    <Tag
      {...props}
      className="flex w-full min-w-0 items-center gap-2 border-b border-[#1a1a1d] py-2 pr-3 text-left text-sm text-[#9E9EA4] transition hover:bg-[#141416] hover:text-[#F4F4F2]"
      style={{ paddingLeft: paddingLeft + 18 }}
      data-cursor="LINK"
    >
      {isLink ? (
        <Link2 className="h-4 w-4 shrink-0 text-[#9E9EA4]" aria-hidden="true" />
      ) : (
        <FileText className="h-4 w-4 shrink-0 text-[#9E9EA4]" aria-hidden="true" />
      )}
      <span className="truncate font-mono text-[12px] tracking-[0.01em]">{node.name}</span>
      {node.note ? (
        <span className="ml-auto hidden shrink-0 pl-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#666] md:inline">
          {node.note}
        </span>
      ) : null}
    </Tag>
  )
}

export default function FileTree({ data = [], title = 'Estructura', onFileAction }) {
  return (
    <div className="overflow-hidden border border-[#242428] bg-[#0F0F11]">
      <div className="flex items-center justify-between gap-4 border-b border-[#242428] bg-[#141416] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#3a3a3f]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[#3a3a3f]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[#3a3a3f]" aria-hidden="true" />
        </div>
        <p className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E9EA4]">{title}</p>
        <div className="w-10 shrink-0" aria-hidden="true" />
      </div>
      <div className="min-w-0 py-1">
        {data.map((node) => (
          <TreeRow
            key={node.name}
            node={node}
            depth={0}
            defaultOpen
            onFileAction={onFileAction}
          />
        ))}
      </div>
    </div>
  )
}
