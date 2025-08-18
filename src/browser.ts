import { TextlintRuleContext, TextlintRuleReporter } from "@textlint/types";
import { createReporter } from "./reporter";
import { createPrhEngineFromContents, mergePrh } from "./util";

function createPrhEngineForBrowser(context: TextlintRuleContext, options) {
    // create prh config
    const ruleContents = options.ruleContents || [];
    // yaml file + yaml contents
    const prhEngineContent = createPrhEngineFromContents(ruleContents);

    const prhEngine = mergePrh(prhEngineContent);
    return prhEngine;
}

const reporter: TextlintRuleReporter = createReporter(createPrhEngineForBrowser);

export default {
    linter: reporter,
    fixer: reporter
};
