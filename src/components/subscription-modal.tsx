"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Mail } from "lucide-react";

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const formSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  gender: z.enum(["male", "female", "other"], {
    required_error: "Please select a gender.",
  }),
  education: z.enum(["high-school", "bachelor", "master", "phd"], {
    required_error: "Please select your education level.",
  }),
  mobile: z.string().refine((val) => /^\+91[0-9]{10}$/.test(val), {
    message: "Mobile number must be a valid 10-digit number with +91 prefix.",
  }),
  message: z.string().optional(),
});

export default function SubscriptionModal({
  isOpen,
  onClose,
}: SubscriptionModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      mobile: "+91",
      message: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    console.log(values);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        variant: "success",
        title: "Success!",
        description: "You've subscribed for updates.",
      });
      form.reset();
      onClose();
    }, 1000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="h-6 w-6 text-primary" />
            Subscribe for Updates
          </DialogTitle>
          <DialogDescription>
            Get the latest updates, deals, and photography tips delivered
            straight to your inbox.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                    <FormLabel className="w-24 pl-3 pr-2 text-sm text-muted-foreground whitespace-nowrap border-r">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="John Doe"
                        {...field}
                        className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 flex-1 h-9"
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                    <FormLabel className="w-24 pl-3 pr-2 text-sm text-muted-foreground border-r">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        {...field}
                        className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 flex-1 h-9"
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                    <FormLabel className="w-24 pl-3 pr-2 text-sm text-muted-foreground border-r">
                      Gender
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="border-0 focus:ring-0 focus:ring-offset-0 flex-1 h-9">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="education"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                    <FormLabel className="w-24 pl-3 pr-2 text-sm text-muted-foreground border-r">
                      Education
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="border-0 focus:ring-0 focus:ring-offset-0 flex-1 h-9">
                          <SelectValue placeholder="Select education" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="high-school">High School</SelectItem>
                        <SelectItem value="bachelor">Bachelor's</SelectItem>
                        <SelectItem value="master">Master's</SelectItem>
                        <SelectItem value="phd">PhD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                    <FormLabel className="w-24 pl-3 pr-2 text-sm text-muted-foreground whitespace-nowrap border-r">
                      Mobile
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="9876543210"
                        {...field}
                        onChange={(e) => {
                          let value = e.target.value;
                          if (!value.startsWith("+91")) {
                            value = "+91" + value.replace(/^\+91/, "");
                          }
                          // Restrict to 13 characters (+91 and 10 digits)
                          if (value.length > 13) {
                            value = value.substring(0, 13);
                          }
                          field.onChange(value);
                        }}
                        onKeyDown={(e) => {
                          if (
                            e.currentTarget.selectionStart === 3 &&
                            (e.key === "Backspace" || e.key === "Delete")
                          ) {
                            e.preventDefault();
                          }
                        }}
                        className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 flex-1 h-9"
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-start rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                    <FormLabel className="w-24 pl-3 pr-2 text-sm text-muted-foreground pt-2 border-r">
                      Message
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Write your message here..."
                        className="resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 flex-1"
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Subscribing..." : "Subscribe"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
