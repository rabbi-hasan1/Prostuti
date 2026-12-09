import { Button } from "@/components/ui/button";
import { SearchButton } from "./search-button";

export default function QuestionBankCard() {
  return (
    <div className=" w-full md:max-w-7xl flex items-center gap-2 justify-between border-b pb-2">
      <Button variant="secondary" className="font-bangla">
        বিষয়ভিত্তিক
      </Button>

      <SearchButton />
    </div>
  );
}
