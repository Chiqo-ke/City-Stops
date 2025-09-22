'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Camera, Car, Loader2, MapPin, Save, Bus, Plus, X } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';

import { validateBusStopData } from '@/ai/flows/validate-bus-stop-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import type { StoredBusStopData } from '@/lib/types';
import { Separator } from './ui/separator';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  aliases: z.string().optional(),
  latitude: z.number({ required_error: 'Please capture GPS location.' }),
  longitude: z.number({ required_error: 'Please capture GPS location.' }),
  gpsAccuracy: z.number().optional(),
  psvType: z.string().min(1, 'PSV Type is required.'),
  routes: z.array(z.object({ value: z.string().min(1, "Route cannot be empty.") })).optional(),
  photo: z.custom<FileList>().optional(),
});

type BusStopFormProps = {
  collectorId: string;
  deviceId: string;
  onSave: (data: Omit<StoredBusStopData, 'id' | 'timestamp'>) => void;
};

export function BusStopForm({ collectorId, deviceId, onSave }: BusStopFormProps) {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      aliases: '',
      psvType: '',
      routes: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "routes"
  });

  const photoRef = form.register('photo');

  useEffect(() => {
    // Cleanup for photo preview URL
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          form.setValue('latitude', position.coords.latitude, { shouldValidate: true });
          form.setValue('longitude', position.coords.longitude, { shouldValidate: true });
          form.setValue('gpsAccuracy', position.coords.accuracy, { shouldValidate: true });
          toast({
            title: 'Location Captured',
            description: `Lat: ${position.coords.latitude.toFixed(5)}, Lon: ${position.coords.longitude.toFixed(5)}`,
          });
        },
        (error) => {
          toast({ variant: 'destructive', title: 'Error getting location', description: error.message });
        }
      );
    } else {
      toast({ variant: 'destructive', title: 'Geolocation not supported', description: 'Your browser does not support geolocation.' });
    }
  };
  
  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
    } else {
      setPhotoPreview(null);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSaving(true);
    toast({ title: 'Validating data...', description: 'Please wait while we check your entry with AI.' });

    let photoDataUri: string | undefined = undefined;
    if (values.photo && values.photo.length > 0) {
      const file = values.photo[0];
      photoDataUri = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
      });
    }

    try {
      const validationInput = {
        ...values,
        routes: values.routes?.map(r => r.value).join(', '),
        collectorId,
        deviceId,
        photoDataUri,
      };

      const result = await validateBusStopData(validationInput);

      if (!result.isValid) {
        toast({
          variant: 'destructive',
          title: 'Validation Failed',
          description: result.validationErrors.join(', ') || 'AI validation failed. Please check your data.',
        });
        setIsSaving(false);
        return;
      }

      onSave({
        ...values,
        routes: values.routes?.map(r => r.value).join(', '),
        photoDataUri,
        collectorId,
        deviceId,
      });

      toast({
        title: 'Saved!',
        description: 'Bus stop data saved to the offline queue.',
      });

      form.reset();
      setPhotoPreview(null);
      if (form.getValues('photo')) {
         const photoInput = document.querySelector('input[type="file"]') as HTMLInputElement | null;
         if(photoInput) photoInput.value = "";
      }

    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: 'Could not save the data. Please try again.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">New Bus Stop Entry</CardTitle>
        <CardDescription>Fill in the details for the new bus stop. All fields are required.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bus Stop Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Commercial" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="aliases"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Aliases (Optional, comma-separated)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Town, Old Mutual" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Separator />
            
            <div className="space-y-4">
                <FormLabel>Location</FormLabel>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <Button type="button" onClick={handleGetLocation} variant="outline" className="w-full md:w-auto">
                        <MapPin className="mr-2" /> Capture GPS
                    </Button>
                    <FormField
                    control={form.control}
                    name="latitude"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Input placeholder="Latitude" readOnly value={field.value ?? ''} className="bg-muted"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="longitude"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Input placeholder="Longitude" readOnly value={field.value ?? ''} className="bg-muted" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <FormField
                  control={form.control}
                  name="psvType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>PSV Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Matatu, Bus" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-2">
                  <FormLabel>Routes (Optional)</FormLabel>
                  {fields.map((field, index) => (
                    <FormField
                      control={form.control}
                      key={field.id}
                      name={`routes.${index}.value`}
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex items-center gap-2">
                            <FormControl>
                              <Input {...field} placeholder={`Route ${index + 1}`} />
                            </FormControl>
                            <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => append({ value: "" })}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Route
                  </Button>
                </div>
            </div>
            
            <Separator />

            <FormField
              control={form.control}
              name="photo"
              render={() => (
                <FormItem>
                  <FormLabel>Bus Stop Photo</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-4">
                        <Input type="file" accept="image/*" {...photoRef} onChange={handlePhotoChange} className="w-full max-w-xs" />
                        {photoPreview && (
                            <div className="relative w-24 h-24 rounded-md overflow-hidden border">
                                <Image src={photoPreview} alt="Bus stop preview" fill style={{ objectFit: 'cover' }} />
                            </div>
                        )}
                        {!photoPreview && (
                             <div className="w-24 h-24 rounded-md bg-muted flex items-center justify-center">
                                <Camera className="w-8 h-8 text-muted-foreground" />
                             </div>
                        )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isSaving} className="w-full md:w-auto">
                {isSaving ? <Loader2 className="animate-spin" /> : <Save className="mr-2" />}
                {isSaving ? 'Saving...' : 'Save to Queue'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
