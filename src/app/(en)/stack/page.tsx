import { permanentRedirect } from "next/navigation";

export default function StackAlias() {
  permanentRedirect("/about#stack");
}
