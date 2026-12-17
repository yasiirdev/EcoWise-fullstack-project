import {
  Item,
  ItemContent,
  ItemTitle,
  ItemFooter,
} from "../../../components/ui/item";
import { Progress } from "../../../components/ui/progress";

function Card({ value, label, footer, sup, sub }) {
  return (
    <div className=" w-full h-35  md:w-70 md:h-40 max-w-full  bg-white/70 rounded-2xl shadow-xl">
      <Item className="w-full h-full">
        <ItemContent>
          <ItemTitle className="font-Mon text-xs text-gray-500">
            {label}
          </ItemTitle>
          <ItemTitle className="font-Mon text-xs">
            <span className="text-4xl  lg:text-6xl text-green-600">{sup}</span>
            <sub className="text-sm lg:text-xl text-gray-500">{sub}</sub>
          </ItemTitle>
          {value != null && (
            <Progress value={value} max={100} className="w-[90%]  p-1" />
          )}
          <ItemFooter className="text-xs text-gray-500">{footer}</ItemFooter>
        </ItemContent>
      </Item>
    </div>
  );
}

export default Card;
