"use client";

import { useState } from "react";
import { useForm, useWatch, useFormContext } from "react-hook-form";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, UploadCloud, X, Ruler } from "lucide-react";
import AppHeader from "@/components/app-header";
import Image from "next/image";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB per file
const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/jpg",
];
const IMAGE_FORMATS = ["png", "jpg", "jpeg", "webp"] as const;
const DIMENSION_UNITS = ["pixels", "inches"] as const;

const formSchema = z
  .object({
    photos: z
      .custom<File[]>()
      .refine(
        (files) => files && files.length > 0,
        "Please select at least one photo."
      )
      .refine(
        (files) =>
          !files ||
          Array.from(files).every((file) => file.size <= MAX_FILE_SIZE),
        `Each file must be under 10MB.`
      )
      .refine(
        (files) =>
          !files ||
          Array.from(files).every((file) =>
            ALLOWED_IMAGE_TYPES.includes(file.type)
          ),
        "Only .jpg, .jpeg, .png, and .webp formats are supported."
      ),
    imageFormat: z.enum(IMAGE_FORMATS, {
      required_error: "You need to select an image format.",
    }),
    unit: z.enum(DIMENSION_UNITS).optional(),
    width: z.coerce
      .number()
      .positive({ message: "Width must be a positive number." })
      .max(9999, { message: "Width cannot exceed 4 digits." })
      .optional()
      .or(z.literal("")),
    height: z.coerce
      .number()
      .positive({ message: "Height must be a positive number." })
      .max(9999, { message: "Height cannot exceed 4 digits." })
      .optional()
      .or(z.literal("")),
  })
  .refine(
    (data) => {
      // If a dimension is entered, a unit must be selected.
      if ((data.width || data.height) && !data.unit) {
        return false;
      }
      return true;
    },
    {
      message: "If you provide dimensions, you must select a unit.",
      path: ["unit"],
    }
  )
  .refine(
    (data) => {
      // If width is provided, height must also be provided.
      if (data.width && !data.height) {
        return false;
      }
      return true;
    },
    {
      message: "Height is required if width is provided.",
      path: ["height"],
    }
  )
  .refine(
    (data) => {
      // If height is provided, width must also be provided.
      if (data.height && !data.width) {
        return false;
      }
      return true;
    },
    {
      message: "Width is required if height is provided.",
      path: ["width"],
    }
  );

type FormValues = z.infer<typeof formSchema>;

const DimensionsInput = () => {
  const { control } = useFormContext<FormValues>();
  const selectedUnit = useWatch({ control, name: "unit" });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormField
        control={control}
        name="width"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Width {selectedUnit && `(${selectedUnit})`}</FormLabel>
            <FormControl>
              <Input type="number" placeholder="e.g., 1920" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="height"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Height {selectedUnit && `(${selectedUnit})`}</FormLabel>
            <FormControl>
              <Input type="number" placeholder="e.g., 1080" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

export default function UploadPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      photos: [],
      imageFormat: "png",
      unit: "pixels",
      width: "",
      height: "",
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileArray = Array.from(files);
      form.setValue("photos", fileArray);
      const newPreviews = fileArray.map((file) => URL.createObjectURL(file));
      setPreviews(newPreviews);
    }
  };

  const handleRemovePreview = (index: number) => {
    const currentFiles = form.getValues("photos") || [];
    const updatedFiles = currentFiles.filter((_, i) => i !== index);

    form.setValue("photos", updatedFiles);

    const updatedPreviews = previews.filter((_, i) => i !== index);
    setPreviews(updatedPreviews);
  };

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    const formData = new FormData();
    if (values.photos) {
      Array.from(values.photos).forEach((photo) => {
        formData.append("photos", photo);
      });
    }
    formData.append("imageFormat", values.imageFormat);

    if (!values.unit) {
      formData.append("unit", "pixels");
      formData.append("width", "");
      formData.append("height", "");
    } else {
      formData.append("unit", values.unit);
      formData.append("width", String(values.width));
      formData.append("height", String(values.height));
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_NODE_API_SERVER}/photo/resize`,
        {
          method: "POST",
          body: formData,
        }
      );
      const blob = await response.blob();
      if (response.ok) {
        toast({
          variant: "success",
          title: "Upload Successful!",
          description: "Your photos have been uploaded.",
        });
        form.reset();
        setPreviews([]);
        // Create a temporary URL for the blob
        const url = URL.createObjectURL(blob);
        // Create a temporary anchor tag
        const a = document.createElement("a");
        a.href = url;
        a.download = "photos.zip";
        document.body.appendChild(a);
        // Programmatically click the anchor tag
        a.click();
        // Clean up the temporary URL and element
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        throw new Error("Image process failed !");
      }
    } catch (e: unknown) {
      if (e instanceof Error) {
        toast({
          variant: "destructive",
          title: "Upload Failed",
          description: "Something went wrong while uploading your photos.",
        });
        // console.error(`error: ${e.message}`);
      } else {
        // Handle cases where the error is not an `Error` instance.
        toast({
          variant: "destructive",
          title: "Upload Failed",
          description: "An unknown error.",
        });
        console.error("An unknown error occurred:", e);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <AppHeader />
      <div className="container mx-auto py-8 px-4">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full mx-auto"
          >
            <div className="flex flex-col md:flex-row">
              <Card className="max-w-3xl md:w-2/3 mx-auto">
                <CardHeader>
                  <CardTitle className=" text-xl md:text-2xl font-bold tracking-tight">
                    Upload Your Photos
                  </CardTitle>
                  <CardDescription>
                    Select multiple images to resize or convert image format.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="photos"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <div className="flex flex-col items-center justify-center w-full">
                            <label
                              htmlFor="dropzone-file"
                              className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80"
                            >
                              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground">
                                  <span className="font-semibold">
                                    Click to upload
                                  </span>{" "}
                                  or drag and drop
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  PNG, JPG, JPEG, WEBP (MAX. 10MB each)
                                </p>
                              </div>
                              <Input
                                id="dropzone-file"
                                type="file"
                                className="hidden"
                                multiple
                                onChange={handleFileChange}
                              />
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
                          <div key={src} className="relative group">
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
                </CardContent>
              </Card>

              <div className="space-y-4  p-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  {/* <Ruler className="text-primary" /> */}
                  Image Output Dimensions ( W x H ) (Optional)
                </h3>
                <p className="text-sm text-muted-foreground">
                  Select a unit to specify width and height for image resizing.
                  Leave blank to keep original dimensions.
                </p>
                <FormField
                  control={form.control}
                  name="unit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dimension Unit</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit (px or in)" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="pixels">Pixels (px)</SelectItem>
                          <SelectItem value="inches">Inches (in)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DimensionsInput />

                <FormField
                  control={form.control}
                  name="imageFormat"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Select Image Output Format</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-row space-x-4"
                        >
                          {IMAGE_FORMATS.map((format) => (
                            <FormItem
                              key={format}
                              className="flex items-center space-x-2 space-y-0"
                            >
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
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
