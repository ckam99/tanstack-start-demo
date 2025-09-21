import { createFileRoute, redirect, useNavigate, useSearch } from '@tanstack/react-router'
import { useForm } from "@tanstack/react-form";
import { z } from 'zod';
import { FieldInfo } from '@/components/form/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect } from 'react';
import { checkAuthAction } from '@/features/auth/actions/auth';
import { useLoginQuery } from '@/features/auth/hooks/auth';
import { loginRequestSchema } from '@/features/auth/actions/login';



export const Route = createFileRoute("/auth/sign-in")({
  beforeLoad: async ({}) => {
    const ctx = await checkAuthAction();
    if (ctx.authenticated) {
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

 const { mutate: submitLogin, error, isError, isSuccess } = useLoginQuery();

 const search = useSearch({ from: "/auth/sign-in"});
 const navigate = useNavigate({from: "/auth/sign-in"})

  useEffect(() => {
    if(isSuccess){
      const to = search.redirect || "/";
      navigate({ to: to });
    }
  }, [isSuccess])

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onChange: loginRequestSchema,
    },
    onSubmit: async ({ value }) => await submitLogin({ data: value }),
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
      {isError && (
        <div className="border border-red-100 text-red-400 bg-red-50 p-4 rounded my-3">
          {error.message}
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
