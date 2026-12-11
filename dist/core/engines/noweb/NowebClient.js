"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NowebClient = void 0;
const noweb_newsletter_1 = require("./noweb.newsletter");
var NewsletterMexQueryIds;
(function (NewsletterMexQueryIds) {
    NewsletterMexQueryIds["NEWSLETTERS_DIRECTORY_LIST"] = "6190824427689257";
    NewsletterMexQueryIds["NEWSLETTERS_DIRECTORY_SEARCH"] = "6802402206520139";
})(NewsletterMexQueryIds || (NewsletterMexQueryIds = {}));
var NewsletterXWAPaths;
(function (NewsletterXWAPaths) {
    NewsletterXWAPaths["NEWSLETTERS_DIRECTORY_LIST"] = "xwa2_newsletters_directory_list";
    NewsletterXWAPaths["NEWSLETTERS_DIRECTORY_SEARCH"] = "xwa2_newsletters_directory_search";
})(NewsletterXWAPaths || (NewsletterXWAPaths = {}));
class NowebClient {
    constructor(sock) {
        this.sock = sock;
    }
    async searchChannelsByView(query) {
        const variables = {
            input: {
                view: query.view,
                filters: {
                    country_codes: query.countries,
                    categories: query.categories,
                },
                limit: query.limit,
                start_cursor: query.startCursor,
            },
        };
        const queryId = NewsletterMexQueryIds.NEWSLETTERS_DIRECTORY_LIST;
        const path = NewsletterXWAPaths.NEWSLETTERS_DIRECTORY_LIST;
        const response = await this.sock.executeWMexQuery(variables, queryId, path);
        return parseNewsletterSearchNode(response);
    }
    async searchChannelsByText(query) {
        const variables = {
            input: {
                search_text: query.text,
                categories: query.categories,
                limit: query.limit,
                start_cursor: query.startCursor,
            },
        };
        const queryId = NewsletterMexQueryIds.NEWSLETTERS_DIRECTORY_SEARCH;
        const path = NewsletterXWAPaths.NEWSLETTERS_DIRECTORY_SEARCH;
        const response = await this.sock.executeWMexQuery(variables, queryId, path);
        return parseNewsletterSearchNode(response);
    }
}
exports.NowebClient = NowebClient;
function parseNewsletterSearchNode(response) {
    const pageInfo = response.page_info;
    const page = {
        startCursor: pageInfo.startCursor,
        endCursor: pageInfo.endCursor,
        hasNextPage: pageInfo.hasNextPage,
        hasPreviousPage: pageInfo.hasPreviousPage,
    };
    const newsletterResult = response.result;
    const newsletters = newsletterResult.map(noweb_newsletter_1.toNewsletterMetadata);
    return {
        page: page,
        newsletters: newsletters,
    };
}
//# sourceMappingURL=NowebClient.js.map