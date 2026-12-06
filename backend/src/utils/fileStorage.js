const fs = require("fs/promises");
const path = require("path");

/**
 * Creates an error that the central error handler will turn into a 500 response.
 * We keep the original error as `cause` so it can be logged for debugging.
 */
function storageError(message, cause) {
  const error = new Error(message);
  error.statusCode = 500;
  error.cause = cause;
  return error;
}

/**
 * Reads and parses a JSON file.
 * If the file does not exist (or is empty), it is created with `defaultValue`
 * so the app can start even when the data file is missing.
 */
async function readJSON(filePath, defaultValue = []) {
  let content;   

  try {
    content = await fs.readFile(filePath, "utf-8");
  } catch (err) {
    // ENOENT = "file not found" -> create it with the default value
    if (err.code === "ENOENT") {
      await writeJSON(filePath, defaultValue);
      return defaultValue;
    }
    throw storageError("Failed to read data file", err);
  }
  // An empty file is treated the same as a missing one
  if (content.trim() === "") {
    await writeJSON(filePath, defaultValue);
    return defaultValue;
  }
  try {
    return JSON.parse(content);
  } catch (err) {
    // Do NOT overwrite a corrupted file - that would destroy existing records.
    throw storageError("Data file contains invalid JSON", err);
  }
}

/**
 * Writes data to a JSON file safely.
 * We first write to a temporary file and then rename it over the real file.
 * Renaming is atomic, so if the app crashes mid-write the original file
 * is never left half-written and existing records are preserved.
 */
async function writeJSON(filePath, data) {
  const tempPath = `${filePath}.tmp`;
console.log(path.dirname(filePath),"path.dirname(filePath)")
  try {
    // Make sure the folder (e.g. data/) exists
    await fs.mkdir(path.dirname(filePath), { recursive: true });

//   value: The data to convert.
// - replacer: null means don't filter or transform properties.
// - space: 2 means use two spaces for indentation.
    await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf-8"); 
    await fs.rename(tempPath, filePath);
  } catch (err) {
    throw storageError("Failed to write data file", err);
  }
}

module.exports = { readJSON, writeJSON };
