import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function SearchButton() {
  return (
    <Field orientation="horizontal" className=" w-1/2 md:max-w-sm">
      <Input type="search" placeholder="Search..." />
      <Button>Search</Button>
    </Field>
  )
}
