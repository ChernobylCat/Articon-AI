import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Info } from "lucide-react";
import React, { ReactElement, ReactNode } from "react";

const HoverInfoCard = ({ renderfield }: { renderfield: ReactNode }) => {
  return (
    <HoverCard>
      <HoverCardTrigger>
        <Info className="size-4" />
      </HoverCardTrigger>
      <HoverCardContent>{renderfield}</HoverCardContent>
    </HoverCard>
  );
};

export default HoverInfoCard;
