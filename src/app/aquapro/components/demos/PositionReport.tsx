import { positionReport } from "../../content";
import { DemoFields, DemoHeader } from "./DemoParts";

export default function PositionReport() {
  return (
    <>
      <DemoHeader title="Position & Event Report" status="Approved" statusAt={3.8}>
        <strong className="font-semibold">Voyage:</strong> EX26001
      </DemoHeader>
      <DemoFields fields={positionReport} />
    </>
  );
}
