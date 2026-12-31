import { writeFile, appendFile, readFile, unlink } from "fs/promises";

const readData = async (filename) => {
  try {
    const content = await readFile(filename, "utf-8");
    return content;
  } catch (e) {
    console.log(e.message);
    console.log("File not found");
  }
  finally {
    console.log("Read data finished")
  }
};

const writeData = async (filename, content) => {
    try {
        await writeFile(filename, content);
    } catch (e) {
        console.log(e.message);
    }
}

const appendData = async (filename, content) => {
  try {
    await appendFile(filename, content);
  } catch (e) {
    console.log(e.message);
  }
};

const deleteData = async (filename) => {
  try {
    await unlink(filename);
  } catch (e) {
    console.log(e.message);
  }
};
// If a function uses await keyword then the function must be asynchronous.

const FILE = "demo.txt";

// CREATE
await writeData(FILE, "line 1: created by writeFile");
console.log(await readData(FILE));

// UPDATE
await appendData(FILE, "\nline 2: added by appendFile");
console.log(await readData(FILE));

// DELETE
await deleteData(FILE);

// READ again -> file is gone, so readData prints the error
await readData(FILE);
