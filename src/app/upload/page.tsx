
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, UploadCloud, X, FileImage } from "lucide-react";
import AppHeader from "@/components/app-header";
import Image from "next/image";
import { uploadPhotos } from "./actions";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB per file
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
const IMAGE_FORMATS = ["png", "jpg", "jpeg", "webp"] as const;

const formSchema = z.object({
  photos: z
    .custom<FileList>()
    .refine((files) => files?.length > 0, "Please select at least one photo.")
    .refine(
      (files) => !files || Array.from(files).every((file) => file.size <= MAX_FILE_SIZE),
      `Each file must be under 10MB.`
    )
    .refine(
      (files) => !files || Array.from(files).every((file) => ALLOWED_IMAGE_TYPES.includes(file.type)),
      "Only .jpg, .jpeg, .png, and .webp formats are supported."
    ),
  imageFormat: z.enum(IMAGE_FORMATS, {
    required_error: "You need to select an image format.",
  }),
  widthPx: z.coerce.number().positive({ message: "Width must be a positive number." }).optional().or(z.literal("")),
  heightPx: z.coerce.number().positive({ message: "Height must be a positive number." }).optional().or(z.literal("")),
  widthIn: z.coerce.number().positive({ message: "Width must be a positive number." }).optional().or(z.literal("")),
  heightIn: z.coerce.number().positive({ message: "Height must be a positive number." }).optional().or(z.literal("")),
}).refine(data => {
    const hasPixelDimensions = data.widthPx || data.heightPx;
    const hasInchDimensions = data.widthIn || data.heightIn;
    return !(hasPixelDimensions && hasInchDimensions);
}, {
    message: "Please provide dimensions in either pixels or inches, but not both.",
    path: ["widthPx"], // You can choose which field to attach the error to
});


type FormValues = z.infer<typeof formSchema>;

export default function UploadPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      photos: undefined,
      imageFormat: "png",
      widthPx: undefined,
      heightPx: undefined,
      widthIn: undefined,
      heightIn: undefined,
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      form.setValue("photos", files);
      const newPreviews = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      setPreviews(newPreviews);
    }
  };

  const handleRemovePreview = (index: number) => {
    const currentFiles = Array.from(form.getValues("photos") || []);
    const updatedFiles = currentFiles.filter((_, i) => i !== index);
    
    // Convert array back to FileList-like object for the form
    const dataTransfer = new DataTransfer();
    updatedFiles.forEach(file => dataTransfer.items.add(file));
    form.setValue("photos", dataTransfer.files);

    const updatedPreviews = previews.filter((_, i) => i !== index);
    setPreviews(updatedPreviews);
  };

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    const formData = new FormData();
    Array.from(values.photos).forEach((photo) => {
      formData.append("photos", photo);
    });
    formData.append("imageFormat", values.imageFormat);
    if (values.widthPx) formData.append("widthPx", String(values.widthPx));
    if (values.heightPx) formData.append("heightPx", String(values.heightPx));
    if (values.widthIn) formData.append("widthIn", String(values.widthIn));
    if (values.heightIn) formData.append("heightIn", String(values.heightIn));

    try {
      await uploadPhotos(formData);
      toast({
        variant: "success",
        title: "Upload Successful!",
        description: "Your photos have been uploaded.",
      });
      form.reset();
      setPreviews([]);
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Upload Failed",
        description: "Something went wrong while uploading your photos.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="container mx-auto py-8 px-4">
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight">
              Upload Your Photos
            </CardTitle>
            <CardDescription>
              Select multiple images to add to your gallery.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="photos"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="flex flex-col items-center justify-center w-full">
                          <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                  <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                  <p className="text-xs text-muted-foreground">PNG, JPG, JPEG, WEBP (MAX. 10MB each)</p>
                              </div>
                              <Input id="dropzone-file" type="file" className="hidden" multiple onChange={handleFileChange} />
                          </label> 
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {previews.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Image Previews</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {previews.map((src, index) => (
                        <div key={index} className="relative group">
                           <Image
                            src={src}
                            alt={`Preview ${index + 1}`}
                            width={150}
                            height={150}
                            className="object-cover w-full h-full rounded-md aspect-square"
                            onLoad={() => URL.revokeObjectURL(src)}
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => handleRemovePreview(index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <h3 className="text-lg font-medium">Dimensions (Pixels)</h3>
                        <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="widthPx"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Width (px)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="e.g., 1920" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        <FormField
                            control={form.control}
                            name="heightPx"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Height (px)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="e.g., 1080" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <h3 className="text-lg font-medium">Dimensions (Inches)</h3>
                        <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="widthIn"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Width (in)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="e.g., 10" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        <FormField
                            control={form.control}
                            name="heightIn"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Height (in)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="e.g., 8" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        </div>
                    </div>
                </div>


                <FormField
                  control={form.control}
                  name="imageFormat"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Select Image Format</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-row space-x-4"
                        >
                          {IMAGE_FORMATS.map((format) => (
                            <FormItem key={format} className="flex items-center space-x-2 space-y-0">
                              <FormControl>
                                <RadioGroupItem value={format} />
                              </FormControl>
                              <FormLabel className="font-normal uppercase">
                                {format}
                              </FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <UploadCloud className="mr-2" />
                      Upload Photos
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    

    