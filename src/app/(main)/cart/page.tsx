
import { requireRole } from "@/lib/role";
import CartContent from "./CartContent";

const CartPage = async () => {
  await requireRole("buyer");

  return <CartContent />;
};

export default CartPage;