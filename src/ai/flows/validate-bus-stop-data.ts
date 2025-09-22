'use server';

/**
 * @fileOverview Validates bus stop data using AI to identify potential inaccuracies.
 *
 * - validateBusStopData - A function that validates the bus stop data.
 * - ValidateBusStopDataInput - The input type for the validateBusStopData function.
 * - ValidateBusStopDataOutput - The return type for the validateBusStopData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateBusStopDataInputSchema = z.object({
  name: z.string().describe('The name of the bus stop.'),
  aliases: z.string().optional().describe('Alternative names for the bus stop.'),
  latitude: z.number().describe('The latitude of the bus stop.'),
  longitude: z.number().describe('The longitude of the bus stop.'),
  gpsAccuracy: z
    .number()
    .optional()
    .describe('The accuracy of the GPS coordinates in meters.'),
  psvType: z.string().optional().describe('The type of PSV that uses the bus stop.'),
  routes: z.string().optional().describe('The routes that serve the bus stop.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      'A photo of the bus stop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'// The routes that serve the bus stop.
    ),
  collectorId: z.string().describe('Unique identifier of data collector.'),
  deviceId: z.string().describe('Unique identifier of device used.'),
});
export type ValidateBusStopDataInput = z.infer<typeof ValidateBusStopDataInputSchema>;

const ValidateBusStopDataOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the bus stop data is valid or not.'),
  validationErrors: z
    .array(z.string())
    .describe('A list of validation errors, if any.'),
});
export type ValidateBusStopDataOutput = z.infer<typeof ValidateBusStopDataOutputSchema>;

export async function validateBusStopData(
  input: ValidateBusStopDataInput
): Promise<ValidateBusStopDataOutput> {
  return validateBusStopDataFlow(input);
}

const validateBusStopDataPrompt = ai.definePrompt({
  name: 'validateBusStopDataPrompt',
  input: {schema: ValidateBusStopDataInputSchema},
  output: {schema: ValidateBusStopDataOutputSchema},
  prompt: `You are an expert data validator, specializing in identifying errors and inconsistencies in bus stop data.

  You will receive data about a bus stop and your task is to validate the data and identify any potential issues.
  Consider the following aspects when validating the data:

  - Completeness: Check if all required fields (name, latitude, longitude, collectorId, deviceId) are present.
  - Coordinate Validity: Verify that the latitude is within -90 and 90, and longitude is within -180 and 180.
  - GPS Accuracy: If GPS accuracy is provided, assess if it is a reasonable value (e.g., not excessively high).
  - Consistency: Check if the provided data is consistent. For example, if the bus stop name is provided, check that the coordinates are in the right location to match the name.
  - Realism: Check if the bus stop looks real, and adheres to real-world expectations. For example, a PSV route cannot be "none".

  Here is the bus stop data you need to validate:

  Name: {{{name}}}
  Aliases: {{{aliases}}}
  Latitude: {{{latitude}}}
  Longitude: {{{longitude}}}
  GPS Accuracy: {{{gpsAccuracy}}}
  PSV Type: {{{psvType}}}
  Routes: {{{routes}}}
  Collector ID: {{{collectorId}}}
  Device ID: {{{deviceId}}}
  {{#if photoDataUri}}Photo: {{media url=photoDataUri}}{{/if}}

  Provide your output in JSON format with 'isValid' set to true if the data is valid, and false otherwise. If 'isValid' is false, provide a list of 'validationErrors' describing the issues found.
  `,
});

const validateBusStopDataFlow = ai.defineFlow(
  {
    name: 'validateBusStopDataFlow',
    inputSchema: ValidateBusStopDataInputSchema,
    outputSchema: ValidateBusStopDataOutputSchema,
  },
  async input => {
    const {output} = await validateBusStopDataPrompt(input);
    return output!;
  }
);
