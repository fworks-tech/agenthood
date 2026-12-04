import { PassThrough } from 'node:stream'
import { describe, expect, it, vi } from 'vitest'
import { MAX_MCP_MESSAGE_BYTES, StdioTransport } from '../../../src/mcp/server.ts'

describe('StdioTransport', () => {
  it('rejects an oversized unterminated message', async () => {
    const input = new PassThrough()
    const transport = new StdioTransport(input, new PassThrough())
    const onerror = vi.fn()
    const onclose = vi.fn()
    transport.onerror = onerror
    transport.onclose = onclose
    await transport.start()

    input.write('x'.repeat(MAX_MCP_MESSAGE_BYTES + 1))

    expect(onerror).toHaveBeenCalledWith(expect.objectContaining({ message: 'MCP message exceeds the size limit' }))
    expect(onclose).toHaveBeenCalledOnce()
  })
})
