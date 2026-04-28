import { redirect } from "next/navigation";
import { AppRoutePath } from "@/config/routes";

export default function Home() {
  redirect(AppRoutePath.Dashboard);
}
