import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";

type DashboardOverviewProps = {
  onUpdateCount?: () => void;
  count: number
};

export default function DashboardOverview(props: DashboardOverviewProps) {
  return (
    <div className="p-8">
      <h1 className="text-4xl flex items-center mb-4">
        <Icon
          name="home"
          height={30}
          width={30}
          className="size-8 text-green-500 mr-2"
        />
        <div>Counter</div>
      </h1>
      <Button onClick={props.onUpdateCount}>Add 1 to {props.count}</Button>
      {/* <HomeIcon height={30} width={30} className="size-5 text-blue-500" /> */}
    </div>
  );
}