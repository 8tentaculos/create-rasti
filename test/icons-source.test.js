import { listSvgFiles } from '../extras/rasti-icons/src/generate.js';

/**
 * Stubs `fetch` with a Git Trees API response and records the requested URLs.
 * @param {object} body - JSON body of the response
 * @returns {string[]} Requested URLs
 */
function stubTrees(body) {
    const urls = [];
    vi.stubGlobal('fetch', async (url) => {
        urls.push(url);
        return { ok : true, json : async () => body };
    });
    return urls;
}

describe('listSvgFiles', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('lists every SVG blob of the directory tree, past the contents API limit', async () => {
        const tree = Array.from({ length : 1036 }, (_, i) => ({ path : `icon-${i}.svg`, type : 'blob' }));
        const urls = stubTrees({ tree : [...tree, { path : 'README.md', type : 'blob' }, { path : 'nested', type : 'tree' }], truncated : false });

        const files = await listSvgFiles('https://api.github.com/repos/halfmage/pixelarticons/contents/svg');

        expect(urls).toEqual(['https://api.github.com/repos/halfmage/pixelarticons/git/trees/HEAD%3Asvg']);
        expect(files).toHaveLength(1036);
        expect(files[0]).toEqual({
            name : 'icon-0.svg',
            url : 'https://raw.githubusercontent.com/halfmage/pixelarticons/HEAD/svg/icon-0.svg'
        });
    });

    it('reads a nested path and the ref of the source URL', async () => {
        const urls = stubTrees({ tree : [{ path : 'bolt.svg', type : 'blob' }], truncated : false });

        const files = await listSvgFiles('https://api.github.com/repos/owner/repo/contents/optimized/24/outline/?ref=v2');

        expect(urls).toEqual(['https://api.github.com/repos/owner/repo/git/trees/v2%3Aoptimized%2F24%2Foutline']);
        expect(files[0].url).toBe('https://raw.githubusercontent.com/owner/repo/v2/optimized/24/outline/bolt.svg');
    });

    it('rejects a source that is not a contents API URL', async () => {
        await expect(listSvgFiles('https://example.com/icons')).rejects.toThrow('GitHub contents API URL');
    });

    it('rejects a truncated listing', async () => {
        stubTrees({ tree : [], truncated : true });

        await expect(listSvgFiles('https://api.github.com/repos/owner/repo/contents/svg')).rejects.toThrow('truncated');
    });
});
