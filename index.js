import * as core from "@actions/core";
import * as github from "@actions/github";
import * as exec from "@actions/exec";

const status = await exec.exec("git", [
    "status"
]);

core.info(`Git status exit code: ${status}`);
