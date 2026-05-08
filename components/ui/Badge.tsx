type Props = {
  status: number;
  text: string;
};

export default function Badge({ status, text }: Props) {
  const getStatusColor = () => {
    switch (status) {
      case 1:
        return "bg-green-500"; // Active

      case 2:
        return "bg-red-500"; // Expired

      case 3:
        return "bg-yellow-500 text-black"; // Suspended

      default:
        return "bg-gray-400";
    }
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}
    >
      {text}
    </span>
  );
}