import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import useChatStore from "@/stores/chatStore";
import { AvailableModel } from "@/types";

// label和value不一致，到时候再开一个自定义模型的setting
// temporary
const models = [
  { label: "Deepseek-V3.2", value: "deepseek-ai/DeepSeek-V3.2", group: "免费" },
  { label: "MiniMax-M2.5", value: "Pro/MiniMaxAI/MiniMax-M2.5", group: "通用" },
  {
    label: "Qwen3-VL-32B-Thinking",
    value: "Qwen/Qwen3-VL-32B-Thinking",
    group: "通用",
  },
  { label: "GPT4无效", value: "GPT4", group: "图像生成" },
  {
    label: "Stable-Diffusion无效",
    value: "Stable-Diffusion",
    group: "图像生成",
  },
  { label: "QWen无效", value: "QWen", group: "图像生成" },
];

const groupedModels = models.reduce(
  (acc, model) => {
    if (!acc[model.group]) {
      acc[model.group] = [];
    }
    acc[model.group].push(model);
    return acc;
  },
  {} as Record<string, typeof models>,
);

const InputModelSelector = () => {
  const currentModel = useChatStore((state) => state.currentModel);
  const setCurrentModel = useChatStore((state) => state.setCurrentModel);

  return (
    <div className="tracking-wider">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="h-10 w-max py-2 px-4 justify-start cursor-pointer"
          >
            {models.find((m) => m.value === currentModel)?.label ||
              "Free Model"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start" className="w-56">
          <DropdownMenuRadioGroup
            value={currentModel}
            onValueChange={(value) => setCurrentModel(value as AvailableModel)}
          >
            {Object.entries(groupedModels).map(
              ([groupName, groupModels], index) => (
                <div key={groupName}>
                  {index > 0 && <DropdownMenuSeparator />}
                  <DropdownMenuLabel>{groupName}</DropdownMenuLabel>
                  {groupModels.map((model) => (
                    <DropdownMenuRadioItem
                      value={model.value}
                      key={model.value}
                    >
                      {model.label}
                      <DropdownMenuShortcut>
                        {groupName === "免费" || (
                          <Badge variant={"outline"}>Pro</Badge>
                        )}
                      </DropdownMenuShortcut>
                    </DropdownMenuRadioItem>
                  ))}
                </div>
              ),
            )}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default InputModelSelector;
