export type ArgValue = string | boolean;

export type WorkshopField =
  | { key: "label"; kind: "text"; label: string; placeholder?: string }
  | {
      key: string;
      kind: "seg";
      label: string;
      options: { value: string; label: string }[];
    }
  | { key: string; kind: "bool"; label: string };

export type WorkshopComponent = {
  id: "button" | "badge" | "switch";
  name: string;
  cn: string;
  symbol: string;
  importName: string;
  pkgPath: string;
  fields: WorkshopField[];
};

export type WorkshopStory = {
  id: string;
  componentId: WorkshopComponent["id"];
  name: string;
  cnName: string;
  args: Record<string, ArgValue>;
};

export const workshopComponents: WorkshopComponent[] = [
  {
    id: "button",
    name: "Button",
    cn: "按钮",
    symbol: "B",
    importName: "Button",
    pkgPath: "./Button",
    fields: [
      { key: "label", kind: "text", label: "文案 label" },
      {
        key: "variant",
        kind: "seg",
        label: "语气 variant",
        options: [
          { value: "solid", label: "实心" },
          { value: "outline", label: "描边" },
          { value: "ghost", label: "幽灵" },
        ],
      },
      {
        key: "size",
        kind: "seg",
        label: "尺寸 size",
        options: [
          { value: "sm", label: "S" },
          { value: "md", label: "M" },
          { value: "lg", label: "L" },
        ],
      },
      { key: "loading", kind: "bool", label: "加载中 loading" },
      { key: "disabled", kind: "bool", label: "禁用 disabled" },
      { key: "icon", kind: "bool", label: "尾标 icon" },
    ],
  },
  {
    id: "badge",
    name: "Badge",
    cn: "徽章",
    symbol: "G",
    importName: "Badge",
    pkgPath: "./Badge",
    fields: [
      { key: "label", kind: "text", label: "文案 label" },
      {
        key: "tone",
        kind: "seg",
        label: "色调 tone",
        options: [
          { value: "ink", label: "墨黑" },
          { value: "accent", label: "胭脂" },
          { value: "ok", label: "通过" },
          { value: "warn", label: "提醒" },
        ],
      },
      { key: "dot", kind: "bool", label: "状态点 dot" },
    ],
  },
  {
    id: "switch",
    name: "Switch",
    cn: "开关",
    symbol: "S",
    importName: "Switch",
    pkgPath: "./Switch",
    fields: [
      { key: "label", kind: "text", label: "文案 label" },
      { key: "checked", kind: "bool", label: "已开启 checked" },
      { key: "disabled", kind: "bool", label: "禁用 disabled" },
    ],
  },
];

export const workshopStories: WorkshopStory[] = [
  {
    id: "primary",
    componentId: "button",
    name: "Primary",
    cnName: "主操作",
    args: {
      label: "开始构建",
      variant: "solid",
      size: "md",
      loading: false,
      disabled: false,
      icon: true,
    },
  },
  {
    id: "secondary",
    componentId: "button",
    name: "Secondary",
    cnName: "次操作",
    args: {
      label: "阅读文档",
      variant: "outline",
      size: "md",
      loading: false,
      disabled: false,
      icon: false,
    },
  },
  {
    id: "quiet",
    componentId: "button",
    name: "Quiet",
    cnName: "安静态",
    args: {
      label: "稍后再说",
      variant: "ghost",
      size: "sm",
      loading: false,
      disabled: false,
      icon: false,
    },
  },
  {
    id: "loading",
    componentId: "button",
    name: "Loading",
    cnName: "加载中",
    args: {
      label: "正在发布",
      variant: "solid",
      size: "md",
      loading: true,
      disabled: false,
      icon: false,
    },
  },
  {
    id: "passed",
    componentId: "badge",
    name: "Passed",
    cnName: "已通过",
    args: { label: "已通过", tone: "ok", dot: true },
  },
  {
    id: "review",
    componentId: "badge",
    name: "Review",
    cnName: "待审阅",
    args: { label: "待审阅", tone: "warn", dot: true },
  },
  {
    id: "fresh",
    componentId: "badge",
    name: "Fresh",
    cnName: "新版本",
    args: { label: "v11.1", tone: "accent", dot: false },
  },
  {
    id: "note",
    componentId: "badge",
    name: "Note",
    cnName: "说明",
    args: { label: "内部试验", tone: "ink", dot: false },
  },
  {
    id: "on",
    componentId: "switch",
    name: "On",
    cnName: "开启",
    args: { label: "自动发布", checked: true, disabled: false },
  },
  {
    id: "off",
    componentId: "switch",
    name: "Off",
    cnName: "关闭",
    args: { label: "自动发布", checked: false, disabled: false },
  },
  {
    id: "locked",
    componentId: "switch",
    name: "Locked",
    cnName: "禁用",
    args: { label: "企业单点登录", checked: true, disabled: true },
  },
];

export function formatArgValue(value: ArgValue) {
  return typeof value === "string" ? JSON.stringify(value) : String(value);
}

export function buildStorySource(
  component: WorkshopComponent,
  story: WorkshopStory,
  args: Record<string, ArgValue>,
) {
  const argLines = component.fields
    .map((field) => `    ${field.key}: ${formatArgValue(args[field.key] ?? "")},`)
    .join("\n");

  return `import preview from "../.storybook/preview";
import { ${component.importName} } from "${component.pkgPath}";

const meta = preview.meta({
  component: ${component.importName},
});

export const ${story.name} = meta.story({
  args: {
${argLines}
  },
});`;
}
