/* eslint-disable no-unused-vars */
import { HashRouter } from "react-router-dom";

import supabase, { supabaseUrl } from "./supabase";

export default async function getCabins() {
  console.log("getCabins called");
  let { data, error } = await supabase.from("cabins").select("*");
  if (error) {
    console.error(error);
    throw new Error("Cabins could not get loaded");
  }
  return data;
}

//can just use cabin cause its got the same column names as the table
export async function createEditCabin(cabin, id) {
  const hasImagePath = cabin.image?.startsWith?.(supabaseUrl);
  /*https://sgmapijgxbikctpnbpbh.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg */

  const imageName = `${Math.random()}-${cabin.image.name}`.replaceAll("/", "");
  const imagePath = hasImagePath
    ? cabin.image
    : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

  //1.create/edit cabin
  let query = supabase.from("cabins");
  //A) create new cabin
  if (!id) query = query.insert([{ ...cabin, image: imagePath }]);
  //B) edit existing cabin

  if (id) query = query.update({ ...cabin, image: imagePath }).eq("id", id);

  //insert doesnt return by itself -i.e. data returns empty, if we want to return the newly created object we need to say .select and .single (that takes object just created out of the array)
  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("The cabin  could not be created");
  }

  //2 if success then upload image unless we're editing or duplicating and the image is already uploaded
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("cabin-images")
    .upload(imageName, cabin.image, {
      cacheControl: "3600",
      upsert: false,
    });

  //3. if image didn't get uploaded delete the created cabin
  if (storageError) {
    console.error(storageError);
    await supabase.from("cabins").delete().eq("id", data.id);
    console.log(storageError);
    throw new Error("The cabin image could not be uploaded");
  }

  return data;
}

export async function deleteCabin(id) {
  const { error } = await supabase.from("cabins").delete().eq("id", id);
  if (error) {
    console.error(error);
    throw new Error("The cabin could not be deleted");
  }
}
