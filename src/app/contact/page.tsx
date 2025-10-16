"use client";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FaEnvelope, FaMap, FaPhone } from "react-icons/fa";
import { z } from "zod";

const ContactPage = () => {
  const formSchema = z.object({
    email: z.string().email(),
    name: z.string(),
    message: z.string()
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  return (
    <div className='py-20'>
      <h1 className='text-4xl font-bold mb-8 text-center'>Contact Me</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
        <div>
          <h2 className='text-xl font-semibold mb-2'>Get in Touch</h2>
          <p className='text-gray-600 mb-12'>I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions</p>
          <div className='space-y-8'>
            <div className='flex space-x-2 items-start'>
              <FaEnvelope className='text-primary text-xl' />
              <div>
                <h3 className='font-semibold'>Email</h3>
                <div className='text-gray-600'>your.email@example.com</div>
              </div>
            </div>

            <div className='flex space-x-2 items-start'>
              <FaPhone className='text-primary text-xl' />
              <div>
                <h3 className='font-semibold'>Phone</h3>
                <div className='text-gray-600'>+966 555 555 555</div>
              </div>
            </div>

            <div className='flex space-x-2 items-start'>
              <FaMap className='text-primary text-xl' />
              <div>
                <h3 className='font-semibold'>Location</h3>
                <div className='text-gray-600'>Jeddah Saudi arabia</div>
              </div>
            </div>
          </div>
        </div>

        <div className='bg-slate-100 dark:bg-gray-900 p-6'>
          <Form {...form}>
            <div className='space-y-8'>
              <FormField
                control={form.control}
                name='name'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input type='text' className='bg-white' placeholder='Your name' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='email'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type='email' className='bg-white' placeholder='Your email' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='message'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea className='bg-white' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button className='w-full cursor-pointer text-white'>Send message</Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
