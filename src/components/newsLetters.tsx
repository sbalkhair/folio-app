"use client";
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form"; // Adjust the import path as needed
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const NewsLetter = () => {
  const formSchema = z.object({
    email: z.string().email()
  });
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: ""
    }
  });
  return (
    <section className='py-20 bg-slate-100 dark:bg-gray-900 rounded-lg shadow-md overflow-hidden'>
      <div className='p-8 md:p-12'>
        <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
          <div>
            <h2 className='text-2xl font-bold mb-4 md:px-0 max-w-4xl mx-auto '>Subscribe To My News Letters</h2>
            <p className='text-gray-600 dark:text-gray-300 '>Get the latest update on my projects, blog posts, and tech insights delivered straight to your index </p>
          </div>
          <Form {...form}>
            <div className='flex gap-3 mt-10'>
              <FormField
                control={form.control}
                name='email'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <Input type='text' placeholder='Enter your email' {...field} className='bg-white' />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type='submit' className='bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-200'>
                Subscribe
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default NewsLetter;
