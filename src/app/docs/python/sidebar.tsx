"use client"

import Link from "next/link"
import React from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar"

// Components list with subcomponents (subfolders) for the sidebar
const components = [
  { name: "advconcepts", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7","sub8","sub9"] },
  { name: "automation", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6"] },
  { name: "basics", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7"] },
  { name: "controlstatement", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7","sub8"] },
  { name: "database", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6"] },
  { name: "datascience", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6"] },
  { name: "datastructure", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7","sub8","sub9","sub10"] },
  { name: "exceptionhandeling", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7"] },
  { name: "filehandeling", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7","sub8"] },
  { name: "functions", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7","sub8","sub9"] },
  { name: "introduction", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7","sub8","sub9"] },
  { name: "librabries", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6"] },
  { name: "oops", subcomponents: ["sub1","sub2","sub3"] },
  { name: "pywebdevlop", subcomponents: ["sub1","sub2","sub3","sub4","sub5","sub6","sub7"] },
]

export default function PythonSidebar() {
  return (
    <SidebarProvider defaultOpen>
      <Sidebar>
        <SidebarContent>
          <SidebarMenu>
            {components.map((component) => (
              <SidebarMenuItem key={component.name}>
                <SidebarMenuButton asChild>
                  <Link href={`/docs/python/${component.name}`}>
                    <span>{component.name.charAt(0).toUpperCase() + component.name.slice(1)}</span>
                  </Link>
                </SidebarMenuButton>
                {component.subcomponents.length > 0 && (
                  <SidebarMenuSub>
                    {component.subcomponents.map((sub) => (
                      <SidebarMenuSubItem key={sub}>
                        <SidebarMenuSubButton asChild>
                          <Link href={`/docs/python/${component.name}/${sub}`}>
                            <span>{sub}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}
