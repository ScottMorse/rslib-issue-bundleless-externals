import strip from "strip-json-comments";
import { parse } from "shell-quote";

export const stripJsonComments = (command: string) => strip(command);

export const parseShellCommand = (command: string) => parse(command);
