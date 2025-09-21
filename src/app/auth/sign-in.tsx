import { createFileRoute, redirect, useRouter, useSearch } from '@tanstack/react-router'
import { useForm } from "@tanstack/react-form";
import { z } from 'zod';
import { FieldInfo } from '@/components/form/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLoginQuery } from '@/features/auth/hooks/auth';
import { loginRequestSchema } from '@/features/auth/actions/login';
import { getLoggedUserAction } from '@/features/auth/actions/auth';



export const Route = createFileRoute("/auth/sign-in")({
  beforeLoad: async ({}) => {
     const user = await getLoggedUserAction();
     if (user) {
       throw redirect({
         to: "/",
       });
     }
  },
   validateSearch: z.object({
    redirect: z.string().optional(),
  }),
  component: RouteComponent,
});



function RouteComponent() {

   const search = useSearch({ from: "/auth/sign-in" });
   const router = useRouter();

 const queryCtx = useLoginQuery({
   onSuccess: async () => {
    const to = search.redirect || "/";
    await router.invalidate()
    router.navigate({ to: to });
    return;
   }
 });

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onChange: loginRequestSchema,
    },
    onSubmit: async ({ value }) => await queryCtx.mutateAsync({ data: value }),
  });

  return (
    <form
      className="p-8"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <div className="text-4xl pb-6">Sign in</div>
      {queryCtx.isError && (
        <div className="border border-red-100 text-red-400 bg-red-50 p-4 rounded my-3">
          {queryCtx.error.message}
        </div>
      )}
      <form.Field
        name="email"
        children={(field) => {
          return (
            <>
              <Input
                type="text"
                placeholder="Username"
                className=" p-2 w-full mb-4"
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              <FieldInfo field={field} />
            </>
          );
        }}
      />
      <form.Field
        name="password"
        children={(field) => {
          return (
            <>
              <Input
                type="password"
                placeholder="Password"
                className="p-2 w-full mb-4"
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              <FieldInfo field={field} />
            </>
          );
        }}
      />

      <form.Subscribe
        selector={(state) => [state.canSubmit, state.isSubmitting]}
        children={([canSubmit, isSubmitting]) => (
          <>
            <Button
              type="submit"
              disabled={!canSubmit}
              className=" p-2 rounded w-full"
            >
              {isSubmitting ? "..." : " Sign In"}
            </Button>
          </>
        )}
      />
    </form>
  );
}
